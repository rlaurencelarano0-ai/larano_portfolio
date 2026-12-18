// Update Footer Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme Toggle (defaults to warm light theme)
const themeToggle = document.getElementById("themeToggle");
let currentTheme = localStorage.getItem("rlaurence_theme") || "light";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  }
  localStorage.setItem("rlaurence_theme", theme);
}

applyTheme(currentTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(currentTheme);
  });
}

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// Activities Page Logic
const activitiesList = document.getElementById("activitiesList");

if (activitiesList) {
  const defaultActivities = [
    {
      title: "Activity 1",
      description: "Personal portfolio intro page — R Laurence P Larano.",
      path: "acticity1/activity1.html"
    },
    { title: "Activity 3", description: "Activity 3 files inside the act3 folder.", path: "act3/" },
    { title: "Activity 4", description: "Activity 4 files inside the act4 folder.", path: "act4/" },
    { title: "Activity 5", description: "Activity 5 files inside the act5 folder.", path: "act5/act5.html" },
    { title: "Activity 6", description: "Activity 6 files inside the act6 folder.", path: "act6/" },
    { title: "Activity 7", description: "Activity 7 files inside the act7 folder.", path: "act7/" },
    { title: "Activity 8", description: "Activity 8 files inside the act8 folder.", path: "act8/" },
    { title: "Activity 9", description: "Activity 9 files inside the act9 folder.", path: "act9/" },
    { title: "Activity 10", description: "Activity 10 files inside the act10 folder.", path: "act10/" },
    { title: "Activity 11", description: "Activity 11 files inside the act11 folder.", path: "act11/" },
    { title: "Activity 12", description: "Activity 12 files inside the act12 folder.", path: "act12/" }
  ];

  let activities = JSON.parse(localStorage.getItem("rlaurence_activities")) || defaultActivities;

  function renderActivities() {
    activitiesList.innerHTML = "";
    activities.forEach((act, index) => {
      const row = document.createElement("div");
      row.className = "activity-row";
      const num = String(index + 1).padStart(2, "0");
      const linkBtn = act.path
        ? `<a href="${act.path}" class="btn btn-outline btn-sm">Open &rarr;</a>`
        : "";
      row.innerHTML = `
        <div class="activity-info">
          <span class="activity-num">${num}</span>
          <div>
            <h3>${act.title}</h3>
            <p>${act.description}</p>
          </div>
        </div>
        <div>${linkBtn}</div>
      `;
      activitiesList.appendChild(row);
    });
  }

  renderActivities();

  // Modal Controls
  const modal = document.getElementById("activityModal");
  const openBtn = document.getElementById("openActivityModalBtn");
  const closeBtn = document.getElementById("closeActivityModal");
  const cancelBtn = document.getElementById("cancelActivityBtn");
  const form = document.getElementById("activityForm");

  openBtn.addEventListener("click", () => modal.classList.remove("hidden"));
  closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
  cancelBtn.addEventListener("click", () => modal.classList.add("hidden"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newAct = {
      title: document.getElementById("actTitle").value.trim(),
      description: document.getElementById("actDescription").value.trim(),
      path: document.getElementById("actPath").value.trim()
    };
    activities.push(newAct);
    localStorage.setItem("rlaurence_activities", JSON.stringify(activities));
    renderActivities();
    form.reset();
    modal.classList.add("hidden");
  });
}

// Contact Form Logic
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    formFeedback.textContent = `Thank you, ${name}! Your message has been received.`;
    formFeedback.classList.remove("hidden");
    contactForm.reset();
  });
}

// Important locations map
const locationsMapElement = document.getElementById("importantLocationsMap");

if (locationsMapElement) {
  if (!window.L) {
    throw new Error("Leaflet did not load, so the Manolo Fortich map cannot be displayed.");
  }

  const importantLocations = [
    { name: "Northern Bukidnon State College (NBSC)", category: "College", coordinates: [8.3602769, 124.8683567] },
    { name: "Manolo Fortich Municipal Hall", category: "Municipal government", coordinates: [8.3717309, 124.8565153] },
    { name: "Manolo Fortich Municipal Police Station", category: "Police station", coordinates: [8.3695445, 124.8680586] },
    { name: "Manolo Fortich Public Market", category: "Public market", coordinates: [8.3657193, 124.8650061] },
    { name: "Manolo Fortich Fire Station", category: "Fire station", coordinates: [8.3693533, 124.8679534] },
    { name: "Manolo Fortich National High School", category: "School", coordinates: [8.3691279, 124.8627931] },
    { name: "Bukidnon Provincial Hospital", category: "Hospital · San Miguel", coordinates: [8.3849702, 124.8390577] },
    { name: "Del Monte Golf and Country Club", category: "Golf course · San Miguel", coordinates: [8.377789, 124.8380238] },
    { name: "Camp Phillips", category: "Community · Agusan Canyon", coordinates: [8.3299111, 124.8133511] },
    { name: "Dahilayan Adventure Park", category: "Tourist attraction · Dahilayan", coordinates: [8.2025293, 124.8586266] }
  ];

  const locationsMap = L.map(locationsMapElement, { scrollWheelZoom: false });

  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: 'Sources: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCan, Esri Japan, METI, Esri China (Hong Kong), Esri Korea, Esri (Thailand), NGCC, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, and the GIS User Community',
    maxZoom: 19
  }).addTo(locationsMap);

  const locationBounds = [];

  importantLocations.forEach((location) => {
    const marker = L.marker(location.coordinates).addTo(locationsMap);
    const [latitude, longitude] = location.coordinates;
    const mapLink = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

    marker.bindPopup(
      `<strong>${location.name}</strong><br>${location.category}<br><a href="${mapLink}" target="_blank" rel="noopener noreferrer">Open in OpenStreetMap</a>`
    );
    marker.bindTooltip(location.name);
    locationBounds.push(location.coordinates);
  });

  locationsMap.fitBounds(locationBounds, { padding: [24, 24], maxZoom: 13 });
}