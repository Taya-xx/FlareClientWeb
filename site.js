const releasePage = "https://github.com/Taya-xx/FlareClient/releases";
const releaseApi = "https://api.github.com/repos/Taya-xx/FlareClient/releases?per_page=12";

async function updateDownloadLinks() {
  try {
    const response = await fetch(releaseApi, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return;

    const releases = await response.json();
    if (!Array.isArray(releases)) return;

    const stable = releases.filter(({ tag_name, prerelease, draft }) =>
      !prerelease && !draft && /^v[1-9]\d{0,8}$/.test(tag_name));
    stable.sort((a, b) => Number(b.tag_name.slice(1)) - Number(a.tag_name.slice(1)));

    for (const release of stable) {
      const version = release.tag_name;
      const filename = "Mindustry-Launcher-" + version + "-Windows-x64.zip";
      const download = releasePage + "/download/" + version + "/" + filename;
      const asset = release.assets?.find((item) =>
        item.name === filename && item.browser_download_url === download);
      if (!asset) continue;

      for (const link of document.querySelectorAll("[data-windows-download]")) link.href = download;
      for (const link of document.querySelectorAll("[data-release-notes]")) link.href = releasePage + "/tag/" + version;
      for (const label of document.querySelectorAll("[data-windows-version]")) {
        const { versionPrefix = "", versionSuffix = "" } = label.dataset;
        label.dataset.windowsVersion = version;
        label.textContent = versionPrefix + version + versionSuffix;
      }
      return;
    }
  } catch {
    // The bundled release links also work when the API is unavailable.
  }
}

void updateDownloadLinks();
