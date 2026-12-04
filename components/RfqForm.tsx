"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { COUNTRIES, INDUSTRIES, type Industry } from "@/lib/data";
import { Icon } from "./Icon";
import { RFQ_EVENT, type RfqPreselect } from "./RfqEvents";

/** Set NEXT_PUBLIC_RFQ_ENDPOINT to a URL that accepts multipart POST. Without it the form runs in preview mode. */
const ENDPOINT = process.env.NEXT_PUBLIC_RFQ_ENDPOINT || "";

const INCOTERMS = ["EXW", "FCA", "FOB", "CFR", "CIF", "DAP", "DDP"];
const CURRENCIES = ["USD", "EUR", "GBP", "AED", "AUD", "CAD", "INR"];
const MAX_FILES = 5;
const MAX_SIZE = 10 * 1024 * 1024;
const OK_EXT = /\.(pdf|png|jpe?g|webp|xlsx?|csv)$/i;
const DEFAULT_HINT = "Describe the product, materials, sizes, finish and any reference standards";

type Field = "category" | "description" | "quantity" | "destination_country" | "name" | "company" | "email" | "company_country" | "privacy_ack";
const STEP_FIELDS: Field[][] = [
  ["category", "description", "quantity", "destination_country"],
  ["name", "company", "email", "company_country"],
  ["privacy_ack"],
];
const MESSAGES: Record<Field, string> = {
  category: "Choose the category closest to your requirement",
  description: "Describe what you need in at least 15 characters",
  quantity: "Enter a quantity or estimated volume",
  destination_country: "Enter the destination country",
  name: "Enter your full name",
  company: "Enter your company name",
  email: "Enter a valid business email, e.g. name@company.com",
  company_country: "Enter the country your company is based in",
  privacy_ack: "Please confirm you've read the privacy notice so we can process your enquiry",
};

type Values = Record<Exclude<Field, "privacy_ack">, string> & { privacy_ack: boolean; family: string };

const emptyValues = (category = ""): Values => ({
  category, family: "", description: "", quantity: "", destination_country: "",
  name: "", company: "", email: "", company_country: "", privacy_ack: false,
});

function check(f: Field, v: Values): string {
  const val = v[f];
  let ok = typeof val === "boolean" ? val : val.trim().length > 0;
  if (ok && f === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim());
  if (ok && f === "description") ok = v.description.trim().length >= 15;
  return ok ? "" : MESSAGES[f];
}

const uuid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
      });

const fmtSize = (b: number) => (b < 1024 * 1024 ? Math.max(1, Math.round(b / 1024)) + " KB" : (b / 1024 / 1024).toFixed(1) + " MB");

function rfqId() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `RFQ-${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

const store = (kind: "localStorage" | "sessionStorage") => {
  try { return window[kind]; } catch { return null; }
};
const sget = (kind: "localStorage" | "sessionStorage", k: string) => {
  try { return store(kind)?.getItem(k) ?? null; } catch { return null; }
};

function Err({ id, msg }: { id: string; msg?: string }) {
  return (
    <p className="error-msg" id={`${id}-err`}>
      <Icon name="alert" />
      <span>{msg}</span>
    </p>
  );
}

export default function RfqForm({ industry }: { industry?: Industry }) {
  const reduce = useRef(false);
  const card = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const stepRefs = useRef<(HTMLFieldSetElement | null)[]>([]);
  const descRef = useRef<HTMLTextAreaElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const focusNext = useRef(false);

  const [v, setV] = useState<Values>(() => emptyValues(industry?.slug));
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [step, setStep] = useState(1);
  const [alert, setAlert] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [drag, setDrag] = useState(false);
  const [sending, setSending] = useState(false);
  const [idem, setIdem] = useState("");
  const [done, setDone] = useState<{ id: string; demo: boolean; email: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const selected = INDUSTRIES.find((i) => i.slug === v.category);
  const hint = selected ? selected.specHint : v.category === "other" ? "Describe the product and what you need from a sourcing partner" : industry?.specHint ?? DEFAULT_HINT;

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIdem(uuid());
  }, []);

  // Links elsewhere on the page can preselect a category or start a consultation request
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<RfqPreselect>).detail;
      if (d.category) {
        setV((x) => ({ ...x, category: d.category!, family: "" }));
        setStep(1);
      }
      if (d.consult) {
        setV((x) => (x.description.trim() ? x : { ...x, description: "I'd like to book a sourcing consultation to discuss: " }));
        setTimeout(() => {
          const el = descRef.current;
          if (!el) return;
          el.focus({ preventScroll: true });
          el.setSelectionRange(el.value.length, el.value.length);
        }, reduce.current ? 0 : 500);
      }
    };
    window.addEventListener(RFQ_EVENT, on);
    return () => window.removeEventListener(RFQ_EVENT, on);
  }, []);

  // Move focus into the new step after Continue / Back
  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    const c = card.current;
    if (c && c.getBoundingClientRect().top < 0) c.scrollIntoView({ behavior: reduce.current ? "auto" : "smooth", block: "start" });
    const first = stepRefs.current[step - 1]?.querySelector<HTMLElement>("input:not([type=hidden]):not([tabindex='-1']), select, textarea");
    setTimeout(() => first?.focus({ preventScroll: true }), 50);
  }, [step]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    const next = { ...v, [k]: val };
    if (k === "category") next.family = "";
    setV(next);
    // Re-check a field the visitor is correcting; the category is checked on every change
    if (k === "category" || (k !== "family" && errors[k as Field])) setErrors((e) => ({ ...e, [k]: check(k as Field, next) }));
  };
  const blur = (f: Field) => {
    const val = v[f];
    if (errors[f] || (typeof val === "string" && val)) setErrors((e) => ({ ...e, [f]: check(f, v) }));
  };

  const validateStep = (n: number) => {
    const bad = STEP_FIELDS[n - 1].filter((f) => check(f, v));
    setErrors((e) => ({ ...e, ...Object.fromEntries(STEP_FIELDS[n - 1].map((f) => [f, check(f, v)])) }));
    if (bad.length) {
      setAlert(bad.length === 1 ? "Please fix the highlighted field" : `Please fix the ${bad.length} highlighted fields`);
      formRef.current?.querySelector<HTMLElement>(`[name="${bad[0]}"]`)?.focus();
      return false;
    }
    setAlert("");
    return true;
  };

  const goTo = (n: number, focus = true) => {
    focusNext.current = focus;
    setAlert("");
    setStep(n);
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const problems: string[] = [];
    const next = [...files];
    Array.from(list).forEach((f) => {
      if (next.length >= MAX_FILES) return problems.push(`Only ${MAX_FILES} files can be attached`);
      if (!OK_EXT.test(f.name)) return problems.push(`${f.name} isn't a supported type (PDF, image or spreadsheet)`);
      if (f.size > MAX_SIZE) return problems.push(`${f.name} is larger than 10 MB`);
      if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    });
    setFiles(next);
    setFileError([...new Set(problems)].join(". "));
  };

  const showSuccess = (id: string, demo: boolean) => {
    setDone({ id, demo, email: v.email.trim() });
    setTimeout(() => {
      successRef.current?.focus({ preventScroll: true });
      card.current?.scrollIntoView({ behavior: reduce.current ? "auto" : "smooth", block: "start" });
    }, 0);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return; // duplicate-click guard (the server should also honour the idempotency key)
    for (let s = 1; s <= 3; s++) {
      if (STEP_FIELDS[s - 1].some((f) => check(f, v))) {
        goTo(s, false);
        validateStep(s);
        return;
      }
    }
    const form = formRef.current!;
    const fd = new FormData(form);
    fd.set("landing_route", sget("sessionStorage", "sh_landing") || window.location.pathname);
    fd.set("referrer", sget("sessionStorage", "sh_referrer") || "");
    fd.set("utm", JSON.stringify({
      first: JSON.parse(sget("localStorage", "sh_first_touch") || "null"),
      latest: JSON.parse(sget("sessionStorage", "sh_latest_touch") || "null"),
      page: window.location.pathname,
    }));
    fd.delete("attachments");
    files.forEach((f) => fd.append("attachments", f, f.name));

    if (fd.get("company_website")) return showSuccess(rfqId(), !ENDPOINT); // bot trap: accept silently

    setSending(true);
    if (!ENDPOINT) {
      setTimeout(() => { setSending(false); showSuccess(rfqId(), true); }, 700);
      return;
    }
    try {
      const r = await fetch(ENDPOINT, { method: "POST", body: fd, headers: { "Idempotency-Key": idem } });
      const body = await r.json().catch(() => ({}));
      setSending(false);
      if (r.ok) return showSuccess(body.rfq_id || body.id || "—", false);
      if (body.errors) setErrors((x) => ({ ...x, ...body.errors }));
      setAlert(body.message || "We couldn't submit your requirement. Your answers are saved, please check the form and try again");
    } catch {
      setSending(false);
      setAlert("Connection problem, your answers are still here. Please try again, or email us");
    }
  };

  const reset = () => {
    formRef.current?.reset();
    setV(emptyValues(industry?.slug));
    setErrors({});
    setFiles([]);
    setFileError("");
    setIdem(uuid());
    setDone(null);
    goTo(1);
  };

  const copy = () => {
    if (!done) return;
    const ok = () => { setCopied(true); setTimeout(() => setCopied(false), 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(done.id).then(ok, () => {});
    else ok();
  };

  const fieldCls = (f: Field, extra = "") => `field${extra}${errors[f] ? " has-error" : ""}`;
  const inv = (f: Field) => (errors[f] ? true : undefined);
  const Req = () => <span className="req" aria-hidden="true">*</span>;
  const Opt = ({ children = "(optional)" }: { children?: string }) => <span className="opt">{children}</span>;

  return (
    <div className="form-card" ref={card}>
      <ol className="form-progress" aria-label="Form progress" hidden={!!done}>
        {[["Requirement", "Requirement"], ["Your details", "Details"], ["Specs & submit", "Specs"]].map(([long, short], i) => (
          <li key={long} aria-current={step === i + 1 ? "step" : undefined} className={i < step - 1 ? "is-done" : undefined}>
            <span className="dot">
              {i < step - 1 ? (
                <>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  <span className="visually-hidden">Completed: </span>
                </>
              ) : i + 1}
            </span>
            <span>
              {i === 0 ? long : (<><span className="step-label-long">{long}</span><span className="step-label-short">{short}</span></>)}
            </span>
          </li>
        ))}
      </ol>

      <form className="rfq-form" noValidate ref={formRef} onSubmit={onSubmit} hidden={!!done}
        onKeyDown={(e) => {
          const t = e.target as HTMLInputElement;
          if (e.key === "Enter" && t.tagName === "INPUT" && t.type !== "checkbox" && step < 3) {
            e.preventDefault();
            if (validateStep(step)) goTo(step + 1);
          }
        }}>
        <div className={`form-alert${alert ? " is-visible" : ""}`} role="alert">
          <Icon name="alert" />
          <span>{alert}</span>
        </div>
        <input type="hidden" name="idempotency_key" value={idem} readOnly />
        <div className="hp" aria-hidden="true">
          <label>Leave this empty <input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        <fieldset className="form-step" hidden={step !== 1} ref={(el) => { stepRefs.current[0] = el; }}>
          <legend>What do you need?</legend>
          <p className="step-hint">A short description is enough to start. You can add specifications in step 3.</p>
          <div className="fields">
            <div className={fieldCls("category")}>
              <label htmlFor="rfq-category">Category<Req /></label>
              <select className="select" id="rfq-category" name="category" required aria-describedby="rfq-category-err" aria-invalid={inv("category")}
                value={v.category} onChange={(e) => set("category", e.target.value)} onBlur={() => blur("category")}>
                <option value="">Select a category</option>
                {INDUSTRIES.map((i) => <option key={i.slug} value={i.slug}>{i.name}</option>)}
                <option value="other">Other sourcing requirement</option>
              </select>
              <Err id="rfq-category" msg={errors.category} />
            </div>
            <div className="field">
              <label htmlFor="rfq-family">Product family<Opt /></label>
              <select className="select" id="rfq-family" name="product_family" disabled={!selected} value={v.family} onChange={(e) => set("family", e.target.value)}>
                {selected ? (
                  <>
                    <option value="">Select a product family</option>
                    {selected.families.map((f) => <option key={f} value={f}>{f}</option>)}
                    <option value="Other">Other / not listed</option>
                  </>
                ) : (
                  <option value="">{v.category === "other" ? "Not applicable" : "Choose a category first"}</option>
                )}
              </select>
            </div>
            <div className={fieldCls("description", " field--full")}>
              <label htmlFor="rfq-desc">Describe your requirement<Req /></label>
              <textarea ref={descRef} className="textarea" id="rfq-desc" name="description" required minLength={15}
                aria-describedby="rfq-desc-help rfq-desc-err" aria-invalid={inv("description")} placeholder={hint}
                value={v.description} onChange={(e) => set("description", e.target.value)} onBlur={() => blur("description")} />
              <p className="help" id="rfq-desc-help">Product, materials, sizes or grades, branding and anything that matters to you.</p>
              <Err id="rfq-desc" msg={errors.description} />
            </div>
            <div className={fieldCls("quantity")}>
              <label htmlFor="rfq-qty">Quantity or estimated volume<Req /></label>
              <input className="input" id="rfq-qty" name="quantity" required placeholder="e.g. 5,000 pcs / 2 containers" aria-describedby="rfq-qty-err" aria-invalid={inv("quantity")}
                value={v.quantity} onChange={(e) => set("quantity", e.target.value)} onBlur={() => blur("quantity")} />
              <Err id="rfq-qty" msg={errors.quantity} />
            </div>
            <div className={fieldCls("destination_country")}>
              <label htmlFor="rfq-dest">Destination country<Req /></label>
              <input className="input" id="rfq-dest" name="destination_country" list="country-list" required autoComplete="off" placeholder="Start typing a country"
                aria-describedby="rfq-dest-err" aria-invalid={inv("destination_country")}
                value={v.destination_country} onChange={(e) => set("destination_country", e.target.value)} onBlur={() => blur("destination_country")} />
              <Err id="rfq-dest" msg={errors.destination_country} />
            </div>
          </div>
        </fieldset>

        <fieldset className="form-step" hidden={step !== 2} ref={(el) => { stepRefs.current[1] = el; }}>
          <legend>Who should we reply to?</legend>
          <p className="step-hint">A named sourcing contact will reply to this address. We don&apos;t share your details with suppliers without your agreement.</p>
          <div className="fields">
            {([
              ["name", "rfq-name", "Full name", "name", "text"],
              ["company", "rfq-company", "Company", "organization", "text"],
              ["email", "rfq-email", "Business email", "email", "email"],
              ["company_country", "rfq-country", "Your country", "country-name", "text"],
            ] as const).map(([f, id, label, ac, type]) => (
              <div key={f} className={fieldCls(f)}>
                <label htmlFor={id}>{label}<Req /></label>
                <input className="input" id={id} name={f} type={type} required autoComplete={ac}
                  list={f === "company_country" ? "country-list" : undefined} inputMode={type === "email" ? "email" : undefined}
                  aria-describedby={`${id}-err`} aria-invalid={inv(f)}
                  value={v[f]} onChange={(e) => set(f, e.target.value)} onBlur={() => blur(f)} />
                <Err id={id} msg={errors[f]} />
              </div>
            ))}
            <div className="field field--full">
              <label htmlFor="rfq-phone">Phone / WhatsApp<Opt /></label>
              <input className="input" id="rfq-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Include country code, e.g. +44 20 1234 5678" />
            </div>
          </div>
        </fieldset>

        <fieldset className="form-step" hidden={step !== 3} ref={(el) => { stepRefs.current[2] = el; }}>
          <legend>Specifications &amp; documents</legend>
          <p className="step-hint">Everything here is optional, but helps us check feasibility faster.</p>
          <div className="fields">
            <div className="field field--full">
              <label htmlFor="rfq-specs">Specifications<Opt /></label>
              <textarea className="textarea" id="rfq-specs" name="specifications" placeholder="Materials, dimensions, standards, certifications, packaging…" />
            </div>
            <div className="field">
              <label htmlFor="rfq-price">Target price or order value<Opt /></label>
              <div className="input-row">
                <input className="input" id="rfq-price" name="target_price" placeholder="e.g. 4.50 per unit" />
                <select className="select" name="currency" aria-label="Currency" defaultValue="USD">
                  {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="rfq-date">Required delivery date<Opt /></label>
              <input className="input" id="rfq-date" name="delivery_date" type="date" />
            </div>
            <div className="field">
              <label htmlFor="rfq-port">Destination port<Opt /></label>
              <input className="input" id="rfq-port" name="port" placeholder="e.g. Felixstowe, Jebel Ali" />
            </div>
            <div className="field">
              <label htmlFor="rfq-inco">Incoterm preference<Opt /></label>
              <select className="select" id="rfq-inco" name="incoterm" defaultValue="">
                <option value="">Select</option>
                {INCOTERMS.map((x) => <option key={x} value={x}>{x}</option>)}
                <option value="unsure">Not sure yet</option>
              </select>
            </div>
            <div className={`field field--full${fileError ? " has-error" : ""}`}>
              <span className="label" id="rfq-files-label">Attachments<Opt>(optional · up to 5 files, 10 MB each)</Opt></span>
              <div className={`dropzone${drag ? " is-drag" : ""}`}
                onDragEnter={() => setDrag(true)} onDragOver={() => setDrag(true)} onDragLeave={() => setDrag(false)} onDrop={() => setDrag(false)}>
                <Icon name="upload" />
                <p><strong>Choose files</strong> or drag them here</p>
                <p className="help">PDF, images or spreadsheets: tech packs, drawings, photos</p>
                <input ref={fileInput} type="file" name="attachments" multiple accept=".pdf,.png,.jpg,.jpeg,.webp,.xls,.xlsx,.csv"
                  aria-labelledby="rfq-files-label" aria-describedby="rfq-files-err"
                  onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
              </div>
              <ul className="file-list" aria-live="polite">
                {files.map((f, idx) => (
                  <li key={f.name + f.size}>
                    <Icon name="file" />
                    <span className="fname">{f.name}</span>
                    <span className="fsize">{fmtSize(f.size)}</span>
                    <button type="button" className="file-remove" aria-label={`Remove ${f.name}`}
                      onClick={() => { setFiles(files.filter((_, i) => i !== idx)); fileInput.current?.focus(); }}>
                      <Icon name="x" />
                    </button>
                  </li>
                ))}
              </ul>
              <Err id="rfq-files" msg={fileError} />
            </div>
            <div className="field field--full">
              <div className="consents">
                <label className="check">
                  <input type="checkbox" name="privacy_ack" required aria-describedby="rfq-privacy-err" aria-invalid={inv("privacy_ack")}
                    checked={v.privacy_ack} onChange={(e) => set("privacy_ack", e.target.checked)} />
                  <span>
                    I have read the <Link href="/privacy/" target="_blank" rel="noopener">privacy notice</Link> and agree that SitaraHub Exports may process this enquiry and contact me about it.<Req />
                  </span>
                </label>
                <div className={fieldCls("privacy_ack")} style={{ marginTop: "-.5rem", paddingLeft: 36 }}>
                  <Err id="rfq-privacy" msg={errors.privacy_ack} />
                </div>
                <label className="check">
                  <input type="checkbox" name="marketing_consent" />
                  <span>Send me occasional sourcing updates. <span className="opt">Optional, unsubscribe any time.</span></span>
                </label>
              </div>
            </div>
          </div>
        </fieldset>

        <div className="form-nav">
          <button type="button" className="btn btn-outline" hidden={step === 1} disabled={sending} onClick={() => goTo(step - 1)}>
            <Icon name="arrow-left" />Back
          </button>
          <span className="step-count" aria-live="polite">Step {step} of 3</span>
          <span className="spacer" />
          <button type="button" className="btn btn-primary" hidden={step === 3} onClick={() => validateStep(step) && goTo(step + 1)}>
            Continue<Icon name="arrow-right" />
          </button>
          <button type="submit" className="btn btn-primary" hidden={step !== 3} disabled={sending} aria-busy={sending}>
            {sending && <span className="spinner" aria-hidden="true" />}
            <span>{sending ? "Submitting…" : "Submit requirement"}</span>
          </button>
        </div>
        <datalist id="country-list">
          {COUNTRIES.map((c) => <option key={c} value={c} />)}
        </datalist>
      </form>

      <div className="rfq-success" hidden={!done} tabIndex={-1} ref={successRef}>
        <div className="success-icon"><Icon name="check" /></div>
        <h3>Thank you, your requirement is in</h3>
        <dl className="ref-box">
          <div><dt>Your RFQ reference</dt><dd>{done?.id ?? "—"}</dd></div>
          <button type="button" className="btn btn-outline" onClick={copy}>{copied ? "Copied" : "Copy reference"}</button>
        </dl>
        <p>Keep this reference for any follow-up. A confirmation email is sent to <strong>{done?.email}</strong>.</p>
        <ol className="next-list">
          <li>A sourcing contact reviews your requirement and confirms any missing details</li>
          <li>We check feasibility with suitable production partners</li>
          <li>You receive a quotation, or a clear explanation if we can&apos;t meet the brief</li>
        </ol>
        <p className="demo-flag" hidden={!done?.demo}>Preview mode: no submission endpoint is configured, so this enquiry was not sent.</p>
        <div><button type="button" className="btn btn-outline" onClick={reset}>Submit another requirement</button></div>
      </div>
    </div>
  );
}
