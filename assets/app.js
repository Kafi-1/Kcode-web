(() => {
  "use strict";
  const OWNER = "Kafi-1";
  const REPO = "kcode";
  const RELEASES_API = "https://api.github.com/repos/" + OWNER + "/" + REPO + "/releases/latest";
  const RELEASES_PAGE = "https://github.com/" + OWNER + "/" + REPO + "/releases/latest";
  const status = document.getElementById("release-status");
  const dot = document.querySelector(".status-dot");
  const button = document.getElementById("download-button");
  const label = document.getElementById("download-label");
  const year = document.getElementById("year");
  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  year.textContent = String(new Date().getFullYear());

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.hidden = true;
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  function setFallback(message) {
    status.textContent = message;
    dot.classList.add("error");
    button.href = RELEASES_PAGE;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
    label.textContent = "View GitHub releases";
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    const units = ["B", "KB", "MB", "GB"];
    let size = bytes;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit++;
    }
    return size.toFixed(unit >= 2 ? 1 : 0) + " " + units[unit];
  }

  async function loadLatestRelease() {
    try {
      const response = await fetch(RELEASES_API, {
        headers: { "Accept": "application/vnd.github+json" },
        cache: "no-store"
      });
      if (!response.ok) {
        if (response.status === 404) setFallback("No published release found yet. Check GitHub for updates.");
        else if (response.status === 403 || response.status === 429) setFallback("Release lookup is temporarily rate-limited. Open GitHub releases.");
        else setFallback("Could not check the latest release. Open GitHub releases.");
        return;
      }
      const release = await response.json();
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const apk = assets.find(asset => typeof asset.name === "string" && asset.name.toLowerCase().endsWith(".apk") && typeof asset.browser_download_url === "string");
      if (!apk) {
        setFallback(release.tag_name ? release.tag_name + " is published, but no APK asset is attached." : "A release exists, but no APK asset is attached.");
        return;
      }
      button.href = apk.browser_download_url;
      button.removeAttribute("target");
      button.removeAttribute("rel");
      label.textContent = "Download latest APK";
      dot.classList.add("ready");
      const version = release.tag_name || release.name || "Latest release";
      const size = formatBytes(apk.size);
      const date = release.published_at ? new Date(release.published_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";
      status.textContent = [version, date, size].filter(Boolean).join(" · ");
    } catch (_) {
      setFallback("Could not connect to GitHub. You can still open the releases page.");
    }
  }

  loadLatestRelease();
})();