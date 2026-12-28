// Each entry becomes a tab and an overview card. Put the app in apps/<id>/index.html.
// summary() returns the line shown on the overview, read from this browser's saved data.
(function () {
  const saved = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const count = (n, one, many) => n + " " + (n === 1 ? one : many);
  window.SKRILLA_LINK = { name: "SkrillaKards", url: "https://skrilla242.github.io/skrillakards-website/#stores" };
  window.SKRILLA_APPS = [
    { id: "skrillacards", name: "SkrillaCards", tag: "Cards", description: "Track card inventory, sales and profit from your CSV exports.",
      summary: () => { const s = saved("skrillakards.v1").sources || []; return count(s.reduce((a, x) => a + (x.cards || []).length, 0), "card line", "card lines") + " from " + count(s.length, "source", "sources"); } },
    { id: "skrillainvestments", name: "SkrillaInvestments", tag: "Stocks", description: "Stock screener with range view and analyst ratings. Not financial advice.",
      summary: () => "Load a tickers CSV to run it" },
    { id: "skrillabbq", name: "SkrillaBBQ", tag: "BBQ", description: "Recipe box, videos, creators and grill cleaning.",
      summary: () => count(Object.keys(saved("skrillaverse.recipes")).length, "recipe", "recipes") + " of your own saved" },
    { id: "skrillabeverages", name: "SkrillaBeverages", tag: "Drinks", description: "Whiskey and bourbon tasting journal.",
      summary: () => count(Object.keys(saved("skrillaverse.bottles")).length, "bottle", "bottles") + " logged" }
  ];
})();
