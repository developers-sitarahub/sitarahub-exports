/** One order record as the buyer would see it. Illustrative data. */
const STAGES = [
  ["Requirement", "02 Sep", "done"],
  ["Feasibility", "05 Sep", "done"],
  ["Quote", "09 Sep", "done"],
  ["Production", "14 Oct", "done"],
  ["QC", "08 Nov", "done"],
  ["Delivery", "On water", "now"],
] as const;

export default function OrderRecord() {
  return (
    <div className="record" aria-hidden="true">
      <div className="record-bar">
        <span className="record-id">RFQ-26-0418</span>
        <span className="record-status"><span className="dot" />Shipped · FCL 40ft</span>
        <span className="record-owner"><span className="avatar">PN</span>Priya Nair, apparel sourcing</span>
      </div>
      <div className="record-body">
        <div className="record-main">
          <p className="record-title">Private-label poplin shirts</p>
          <dl className="record-facts">
            <div><dt>Quantity</dt><dd>6,000 pcs · 3 colourways</dd></div>
            <div><dt>Incoterm</dt><dd>FOB Mundra</dd></div>
            <div><dt>Destination</dt><dd>Felixstowe, UK</dd></div>
          </dl>
        </div>
        <ol className="route">
          {STAGES.map(([n, d, s]) => (
            <li key={n} className={`stop is-${s}`}>
              <span className="stop-dot" />
              <span className="stop-name">{n}</span>
              <span className="stop-date">{d}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="record-foot"><span>Next action</span>Share bill of lading with buyer<span className="record-due">due 21 Nov</span></div>
    </div>
  );
}
