// The deal finder: hash routes, live search and filters. The deals live in
// data.js, so the site needs no network to show them; each deal links out to
// its store in a new tab.
//
//   #/            the list, with search and filters
//   #/deal/<id>   one deal, with its verdict and its source
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { deal, filterDeals, list, missing, rows, sortDeals } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "all", store: "all", minOff: "0", sort: "discount" };

// A filtered list can be linked to: `#/?minoff=50`, `#/?category=Toys+%26+games`,
// `#/?store=Target&q=lego`. The hash query is read into the filter state before
// the first render, so a shared link opens already filtered.
function readHashQuery() {
  const query = location.hash.split("?")[1];
  if (!query) return;
  const params = new URLSearchParams(query);
  const q = params.get("q");
  if (q !== null) state.q = q;
  const category = params.get("category");
  if (category !== null) state.category = category;
  const store = params.get("store");
  if (store !== null) state.store = store;
  const minOff = params.get("minoff");
  if (minOff !== null && ["0", "20", "30", "50"].includes(minOff)) state.minOff = minOff;
  const sort = params.get("sort");
  if (sort !== null && ["discount", "saving", "price-low", "price-high"].includes(sort)) state.sort = sort;
}

readHashQuery();

function applyFilters() {
  const grid = document.getElementById("grid");
  const count = document.getElementById("count");
  if (!grid) return;
  const shown = sortDeals(filterDeals(deals, state.q, state.category, state.store, Number(state.minOff)), state.sort);
  grid.innerHTML = rows(shown);
  count.textContent =
    shown.length === deals.length
      ? `Showing all ${deals.length} deals, biggest discount first.`
      : `Showing ${shown.length} of ${deals.length} deals.`;
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Finds`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = "Friday Finds — Black Friday deals, checked today";
    app.innerHTML = list(deals, state);
    const q = document.getElementById("q");
    const category = document.getElementById("category");
    const store = document.getElementById("store");
    const minOff = document.getElementById("minoff");
    const sort = document.getElementById("sort");
    q.addEventListener("input", () => {
      state.q = q.value;
      applyFilters();
    });
    category.addEventListener("change", () => {
      state.category = category.value;
      applyFilters();
    });
    store.addEventListener("change", () => {
      state.store = store.value;
      applyFilters();
    });
    minOff.addEventListener("change", () => {
      state.minOff = minOff.value;
      applyFilters();
    });
    sort.addEventListener("change", () => {
      state.sort = sort.value;
      applyFilters();
    });
    applyFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
