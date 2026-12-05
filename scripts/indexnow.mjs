// Tell IndexNow search engines (Bing, Yandex, Seznam, Naver, Yep) that the site's pages are new or changed.
// Run after a deploy is live:   npm run indexnow
// Submit only some pages:       npm run indexnow -- /industries/apparel-textiles/ /
// The key file public/<KEY>.txt must already be live on the site, or the API answers 403.

const HOST = "sitarahubexports.com";
const SITE = `https://${HOST}`;
const KEY = "090da05dd915415d8b2447cbbe948957";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;

async function urlsFromSitemap() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`Could not read ${SITE}/sitemap.xml (HTTP ${res.status})`);
  return [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((p) => new URL(p, SITE).toString()) : await urlsFromSitemap();

const keyRes = await fetch(KEY_LOCATION);
const keyText = keyRes.ok ? (await keyRes.text()).trim() : "";
if (keyText !== KEY) {
  console.error(`Key file is not live at ${KEY_LOCATION} (HTTP ${keyRes.status}). Deploy first, then rerun.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});

const meaning = { 200: "OK, URLs submitted", 202: "Accepted, key validation pending", 400: "Bad request", 403: "Key not valid", 422: "URLs don't match the host or key", 429: "Too many requests" };
console.log(`IndexNow: HTTP ${res.status} ${meaning[res.status] ?? ""} for ${urlList.length} URL(s)`);
urlList.forEach((u) => console.log("  " + u));
if (res.status >= 300) {
  console.error(await res.text());
  process.exit(1);
}
