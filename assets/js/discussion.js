(() => {
  const button = document.querySelector(".discussion-load");
  const status = document.querySelector(".discussion-status");
  const thread = document.getElementById("disqus_thread");
  const { shortname, url, identifier, title } = thread.dataset;
  let pending;
  let refresh = false;

  function load() {
    button.disabled = true;
    thread.hidden = false;
    status.textContent = "Loading comments…";
    refresh = false;

    // The embed script can load while the comments iframe is blocked.
    let script;
    const timeout = setTimeout(failed, 15000);
    pending = timeout;

    function failed() {
      if (pending !== timeout) return;
      clearTimeout(timeout);
      pending = null;
      script?.remove();
      thread.hidden = true;
      status.textContent = "Disqus couldn’t load.";
      button.textContent = "Retry comments";
      button.disabled = false;
      button.hidden = false;
    }

    window.disqus_config = function () {
      this.page.url = url;
      if (identifier) this.page.identifier = identifier;
      if (title) this.page.title = title;
      this.callbacks.onReady.push(() => {
        if (pending !== timeout) return;
        clearTimeout(timeout);
        pending = null;
        button.hidden = true;
        status.textContent = "";
        if (refresh) load();
      });
    };

    if (window.DISQUS?.reset) {
      try {
        window.DISQUS.reset({ reload: true, config: window.disqus_config });
      } catch {
        failed();
      }
      return;
    }

    script = document.createElement("script");
    script.src = `https://${shortname}.disqus.com/embed.js`;
    script.onerror = failed;
    document.head.appendChild(script);
  }

  button.hidden = false;
  button.addEventListener("click", load);
  document.addEventListener("themeChanged", () => {
    if (pending) refresh = true;
    else if (button.hidden) load();
  });
})();
