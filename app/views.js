// HTML for the deal finder, built from the deal data in data.js. Every value is
// escaped before it goes into the page, so a deal's text can never break the markup.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

// The "is this really a deal?" signal. It is a verdict from the discount depth
// alone, so it can never flatter a shallow cut: only a cut of 30% or more earns
// the word "real deal", and the note next to it says exactly where the price was
// read, so anyone can re-check it.
export function verdict(d) {
  const pct = percentOff(d);
  if (pct >= 50) return { label: "Real deal — deep cut", level: "deep", text: `${pct}% off list. A cut this deep on a named product at a named store is the real thing.` };
  if (pct >= 30) return { label: "Real deal — solid saving", level: "solid", text: `${pct}% off list. A genuine saving, not a token markdown.` };
  if (pct >= 20) return { label: "Worth a look", level: "ok", text: `${pct}% off list. A real discount, but modest — compare it with the same product elsewhere before buying.` };
  return { label: "Small cut — check first", level: "small", text: `${pct}% off list. The saving is thin; only buy it if you wanted this exact product anyway.` };
}

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function filterDeals(deals, q, category, store, minOff) {
  const query = q.trim().toLowerCase();
  return deals.filter((d) => {
    if (query && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(query)) return false;
    if (category !== "all" && d.category !== category) return false;
    if (store !== "all" && d.store !== store) return false;
    if (minOff > 0 && percentOff(d) < minOff) return false;
    return true;
  });
}

export function sortDeals(deals, sort) {
  const copy = [...deals];
  if (sort === "discount") return copy.sort((a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a));
  if (sort === "saving") return copy.sort((a, b) => saved(b) - saved(a));
  if (sort === "price-low") return copy.sort((a, b) => a.price - b.price);
  if (sort === "price-high") return copy.sort((a, b) => b.price - a.price);
  return copy;
}

function card(d) {
  const v = verdict(d);
  return `<article class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <p class="card-meta"><span class="store">${escape(d.store)}</span> · <span class="category">${escape(d.category)}</span></p>
  <p class="card-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="pct">${percentOff(d)}% off</span></p>
  <p class="card-save">You save ${usd(saved(d))}</p>
  <p class="verdict verdict-${v.level}">${escape(v.label)}</p>
  <p class="card-note">${escape(d.note)}</p>
  <p class="card-links"><a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">See it at ${escape(d.store)} ↗</a></p>
  <p class="card-checked">Checked ${day(d.checked)}</p>
</article>`;
}

export function rows(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deal matches those filters. Try clearing the search or widening the discount.</p>';
  }
  return deals.map(card).join("");
}

export function list(deals, state) {
  const cats = categories(deals);
  const sts = stores(deals);
  const option = (value, label, current) =>
    `<option value="${escape(value)}"${value === current ? " selected" : ""}>${escape(label)}</option>`;
  return `<section class="hero">
  <h1>Black Friday deals, checked today</h1>
  <p class="hero-sub">${deals.length} real deals from ${sts.length} stores, every price checked on Friday 27 November 2026. Each card shows the sale price, the usual price, when it was checked, and a verdict on whether the cut is really a deal.</p>
</section>
<form class="filters" id="filters">
  <label class="search-label">Search <input type="search" id="q" value="${escape(state.q)}" placeholder="Try “AirPods”, “LEGO” or “TV”" autocomplete="off"></label>
  <label>Category
    <select id="category">
      ${option("all", "All categories", state.category)}
      ${cats.map((c) => option(c, c, state.category)).join("")}
    </select>
  </label>
  <label>Store
    <select id="store">
      ${option("all", "All stores", state.store)}
      ${sts.map((s) => option(s, s, state.store)).join("")}
    </select>
  </label>
  <label>Discount
    <select id="minoff">
      ${option("0", "Any discount", state.minOff)}
      ${option("20", "20% off or more", state.minOff)}
      ${option("30", "30% off or more", state.minOff)}
      ${option("50", "50% off or more", state.minOff)}
    </select>
  </label>
  <label>Sort by
    <select id="sort">
      ${option("discount", "Biggest % off", state.sort)}
      ${option("saving", "Biggest $ saving", state.sort)}
      ${option("price-low", "Price: low to high", state.sort)}
      ${option("price-high", "Price: high to low", state.sort)}
    </select>
  </label>
</form>
<p class="count" id="count" aria-live="polite"></p>
<section class="grid" id="grid"></section>
<section class="method">
  <h2>How the “really a deal?” verdict works</h2>
  <p>Every price on this page was read on 27 November 2026 from the source named on the deal's own page — the store's own site, the store's own Black Friday release, or a deals roundup that showed the price live that day. The verdict comes only from the size of the cut: 50% or more is a deep cut, 30–49% is a solid saving, 20–29% is worth a look, and under 20% is a small cut to check before buying. Black Friday prices move during the day, so always confirm the price at the store before you pay.</p>
</section>`;
}

export function deal(d) {
  const v = verdict(d);
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(d.title)}</h1>
  <p class="detail-meta"><span class="store">${escape(d.store)}</span> · <span class="category">${escape(d.category)}</span></p>
  <p class="detail-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="pct">${percentOff(d)}% off</span></p>
  <p class="detail-save">You save ${usd(saved(d))} off the usual price of ${usd(d.was)}.</p>
  <p class="verdict verdict-${v.level} verdict-big">${escape(v.label)}</p>
  <p>${escape(v.text)}</p>
  <p>${escape(d.note)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — you save ${usd(saved(d))}</dd>
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="store-link store-link-big" href="${escape(d.url)}" target="_blank" rel="noopener">See it at ${escape(d.store)} ↗</a></p>
  <p class="fineprint">Prices were checked on 27 November 2026 and can change during Black Friday. The price at checkout is the price that counts.</p>
</article>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
