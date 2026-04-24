(() => {
  const BUTTON_ID = "vlogroute-btn";
  const CONTAINER_SELECTOR = "ytd-menu-renderer #top-level-buttons-computed";
  const VLOGROUTE_URL = "https://vlogroute.com/app";

  let observer = null;

  function openVlogRoute() {
    const encoded = encodeURIComponent(window.location.href);
    window.open(
      `${VLOGROUTE_URL}?url=${encoded}&autoStart=true`,
      "_blank",
      "noopener"
    );
  }

  function createButton() {
    const btn = document.createElement("button");
    btn.id = BUTTON_ID;
    btn.type = "button";
    btn.textContent = "Map this Vlog";
    btn.addEventListener("click", openVlogRoute);
    return btn;
  }

  function tryInject() {
    if (window.location.pathname !== "/watch") return false;
    if (document.getElementById(BUTTON_ID)) return true;

    // Prefer the action bar on the watch page (below the video title).
    const containers = document.querySelectorAll(CONTAINER_SELECTOR);
    let container = null;
    for (const c of containers) {
      // The watch page action bar lives inside #above-the-fold / #actions.
      if (c.closest("#above-the-fold, ytd-watch-metadata, #actions")) {
        container = c;
        break;
      }
    }
    if (!container && containers.length > 0) {
      container = containers[0];
    }
    if (!container) return false;

    const btn = createButton();
    container.prepend(btn);
    return true;
  }

  function injectVlogRouteButton() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }

    if (tryInject()) return;
    if (window.location.pathname !== "/watch") return;

    observer = new MutationObserver(() => {
      if (tryInject()) {
        observer.disconnect();
        observer = null;
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Safety timeout so we don't observe forever.
    setTimeout(() => {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
    }, 15000);
  }

  window.addEventListener("yt-navigate-finish", injectVlogRouteButton);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectVlogRouteButton);
  } else {
    injectVlogRouteButton();
  }
})();
