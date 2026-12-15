(() => {
  const theme = document.getElementById("dark-mode-toggle");
  if (theme) theme.hidden = false;

  // Use only fixed names. No labels, queries, addresses or selected items in event data.
  const sent = new Set();
  const measure = name => {
    if (!name || sent.has(name) || !document.querySelector('script[data-domain="djuleayo.com"]')) return;
    sent.add(name);
    window.plausible ||= function () {
      (window.plausible.q ||= []).push(arguments);
    };
    window.plausible(name);
  };
  document.addEventListener("click", event => {
    const el = event.target.closest("a, button");
    if (!el) return;
    if (el.matches("#recall-search button[data-key]")) measure("Search used");
    if (el.origin === location.origin && el.pathname !== location.pathname) {
      if (el.pathname === "/posts/how-to-keep-a-question/") measure("Open search");
      if (el.pathname === "/posts/non-invasive-shared-brain-matter/") measure("Open essay");
    }
    measure(el.dataset.event);
  }, true);
  document.addEventListener("change", event => {
    if (event.target.matches("#recall-search select")) measure("Search used");
    if (event.target.matches("#recall-edit input")) measure("Collection edited");
    if (event.target.matches("#recall-rule input")) measure("Ranking changed");
  });
  document.addEventListener("playing", event => {
    if (event.target instanceof HTMLVideoElement) measure(event.target.dataset.event);
  }, true);
})();
