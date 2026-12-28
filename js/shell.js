(function () {
  const apps = window.SKRILLA_APPS, link = window.SKRILLA_LINK;
  const $ = id => document.getElementById(id);
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const tabs = $("tabs"), frames = {};

  Object.assign($("topLink"), { href: link.url, textContent: link.name + " \u2197" });
  [{ id: "", name: "Overview" }, ...apps].forEach(a =>
    tabs.append(el("a", { href: a.id ? "#app/" + a.id : "#home", textContent: a.name })));

  function overview() {
    $("appGrid").replaceChildren(...apps.map(app => {
      const card = el("a", { className: "card", href: "#app/" + app.id });
      card.append(el("span", { className: "badge", textContent: app.tag }), el("h3", { textContent: app.name }),
        el("p", { textContent: app.description }), el("div", { className: "stat", textContent: app.summary() }));
      return card;
    }));
  }

  // Each app loads on first visit and stays loaded, so switching tabs keeps your place.
  function route() {
    const app = apps.find(a => location.hash === "#app/" + a.id);
    if (app && !frames[app.id]) {
      frames[app.id] = el("iframe", { src: "apps/" + app.id + "/index.html", title: app.name, allow: "clipboard-write; web-share" });
      $("viewer").append(frames[app.id]);
    }
    for (const id in frames) frames[id].hidden = !app || id !== app.id;
    $("home").hidden = !!app;
    $("viewer").hidden = !app;
    document.body.classList.toggle("in-app", !!app);
    if (!app) overview();
    tabs.querySelectorAll("a").forEach(a => {
      if (a.getAttribute("href") === (app ? "#app/" + app.id : "#home")) {
        a.setAttribute("aria-current", "page");
        tabs.scrollLeft = a.offsetLeft - 40;
      } else a.removeAttribute("aria-current");
    });
    document.title = app ? app.name + " — Skrillaverse" : "Skrillaverse";
    scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  route();
})();
