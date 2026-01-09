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

    card.innerHTML = `
      <h3>${app.name}</h3>
      <p>${app.version}</p>
      <p>Size: ${app.size}</p>
      <a href="${app.file}" download>
        Download ${type}
      </a>
    `;

    section.appendChild(card);
  });
}
