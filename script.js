fetch("apps.json")
  .then(res => res.json())
  .then(data => {
    loadApps(data.apk, "apk-section", "APK");
    loadApps(data.exe, "exe-section", "EXE");
  });

function loadApps(apps, sectionId, type) {
  const section = document.getElementById(sectionId);

  apps.forEach(app => {
    const card = document.createElement("div");
    card.className = "app-card";

    const sizeText = document.createElement("p");
    sizeText.textContent = "Checking size...";

    fetchFileSize(app.file).then(size => {
      sizeText.textContent = size;
    });

    card.innerHTML = `
      <h3>${app.name}</h3>
      <p>${app.version}</p>
    `;

    card.appendChild(sizeText);

    const link = document.createElement("a");
    link.href = app.file;
    link.download = "";
    link.textContent = `Download ${type}`;

    card.appendChild(link);
    section.appendChild(card);
  });
}

async function fetchFileSize(url) {
  try {
    const res = await fetch(url, { method: "HEAD" });
    const size = res.headers.get("content-length");

    if (!size) return "Size: Unknown";

    const mb = size / (1024 * 1024);
    return `Size: ${mb.toFixed(2)} MB`;
  } catch {
    return "Size: Unknown";
  }
}
