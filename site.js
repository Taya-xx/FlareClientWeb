const revealElements = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.removeAttribute("data-pending");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -28px", threshold: 0.08 });

  for (const element of revealElements) {
    if (element.getBoundingClientRect().top < window.innerHeight - 28) continue;
    element.setAttribute("data-pending", "");
    observer.observe(element);
  }

  reducedMotion.addEventListener("change", ({ matches }) => {
    if (!matches) return;
    observer.disconnect();
    for (const element of revealElements) element.removeAttribute("data-pending");
  }, { once: true });
}

const releasePage = "https://github.com/Taya-xx/FlareClient/releases";
const releaseApi = "https://api.github.com/repos/Taya-xx/FlareClient/releases?per_page=12";

async function updateDownloadLinks() {
  try {
    const response = await fetch(releaseApi);
    if (!response.ok) return;

    const releases = await response.json();
    for (const release of releases) {
      const version = release.tag_name;
      if (release.prerelease || release.draft || !/^v[1-9]\d{0,8}$/.test(version)) continue;

      const filename = "Mindustry-Launcher-" + version + "-Windows-x64.zip";
      const download = releasePage + "/download/" + version + "/" + filename;
      const asset = release.assets.find((item) =>
        item.name === filename && item.browser_download_url === download);
      if (!asset) continue;

      for (const link of document.querySelectorAll("[data-windows-download]")) link.href = download;
      for (const link of document.querySelectorAll("[data-release-notes]")) link.href = releasePage + "/tag/" + version;
      for (const label of document.querySelectorAll("[data-windows-version]")) label.textContent = version;
      return;
    }
  } catch {
    // The published v5 download link in the document works without the API.
  }
}

void updateDownloadLinks();
