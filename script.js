// Coordinates for Bengaluru city center.
const bengaluru = [12.9716, 77.5946];

// The app uses bundled Bengaluru OpenStreetMap tiles so it can run cleanly
// inside the in-app browser without external tile requests.
const minZoomLevel = 12;
const maxNativeZoomLevel = 15;
const maxZoomLevel = 18;
const boundsTileSet = {
  z: 12,
  minX: 2929,
  maxX: 2932,
  minY: 1898,
  maxY: 1901
};

const reportButton = document.getElementById("report-button");
const reportModal = document.getElementById("report-modal");
const closeModalButton = document.getElementById("close-modal");
const reportForm = document.getElementById("report-form");
const reportAreaInput = document.getElementById("report-area");
const locationModeInputs = document.querySelectorAll('input[name="location-mode"]');
const customLocationFields = document.getElementById("custom-location-fields");
const reportImageInput = document.getElementById("report-image");
const wasteLevelSelect = document.getElementById("waste-level");
const imagePreview = document.getElementById("image-preview");
const reportError = document.getElementById("report-error");
const chatbotPanel = document.getElementById("chatbot-panel");
const chatbotHeader = document.getElementById("chatbot-header");
const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotBody = document.getElementById("chatbot-body");
const chatbotMessages = document.getElementById("chatbot-messages");
const chatbotForm = document.getElementById("chatbot-form");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotChips = document.querySelectorAll(".chat-chip");

const STORAGE_KEY = "bengaluru-waste-reports";
let currentUserCoords = null;
const majorAreaMarkers = new Map();
const triviaIndexes = new Map();
let chatbotDragState = null;

const areaCoordinateLookup = {
  "mg road": [12.9755, 77.6068],
  "m g road": [12.9755, 77.6068],
  "kr market": [12.9639, 77.5739],
  "k r market": [12.9639, 77.5739],
  "indiranagar": [12.9784, 77.6408],
  "whitefield": [12.9698, 77.75],
  "koramangala": [12.9352, 77.6245],
  "jayanagar": [12.925, 77.5938],
  "malleshwaram": [13.0031, 77.5706],
  "basavanagudi": [12.9429, 77.5738],
  "banashankari": [12.9181, 77.5553],
  "rajajinagar": [12.9915, 77.5545],
  "hebbal": [13.0358, 77.597],
  "yelahanka": [13.1007, 77.5963],
  "hsr layout": [12.9116, 77.6474],
  "btm layout": [12.9166, 77.6101],
  "jp nagar": [12.9077, 77.5858],
  "j p nagar": [12.9077, 77.5858],
  "bellandur": [12.9279, 77.6762],
  "electronic city": [12.8456, 77.6603],
  "marathahalli": [12.9591, 77.6974],
  "domlur": [12.9611, 77.6387],
  "ulsoor": [12.9849, 77.6246],
  "halasuru": [12.9849, 77.6246],
  "shivajinagar": [12.9833, 77.6033],
  "vasanth nagar": [12.9912, 77.5929],
  "sadashivanagar": [13.0078, 77.5785],
  "vijayanagar": [12.9719, 77.537],
  "cv raman nagar": [12.9854, 77.6639],
  "c v raman nagar": [12.9854, 77.6639],
  "basaveshwaranagar": [12.999, 77.546]
};

// Convert tile coordinates into geographic bounds for the local tile set.
function tileToLatLng(x, y, z) {
  const n = 2 ** z;
  const lng = (x / n) * 360 - 180;
  const latRad = Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / n)));
  const lat = (latRad * 180) / Math.PI;
  return [lat, lng];
}

const southWest = tileToLatLng(boundsTileSet.minX, boundsTileSet.maxY + 1, boundsTileSet.z);
const northEast = tileToLatLng(boundsTileSet.maxX + 1, boundsTileSet.minY, boundsTileSet.z);
const tileBounds = L.latLngBounds(southWest, northEast);

// Create the Leaflet map centered on Bengaluru with local pan and zoom.
const map = L.map("map", {
  minZoom: minZoomLevel,
  maxZoom: maxZoomLevel,
  maxBounds: tileBounds,
  maxBoundsViscosity: 1.0,
  zoomControl: true,
  attributionControl: false,
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  wheelPxPerZoomLevel: 100
}).setView(bengaluru, 13);

// Load bundled local OpenStreetMap tiles so the page stays fully local.
L.tileLayer("tiles/{z}/{x}/{y}.png", {
  minZoom: minZoomLevel,
  maxZoom: maxZoomLevel,
  maxNativeZoom: maxNativeZoomLevel,
  bounds: tileBounds,
  noWrap: true,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// Keep the camera inside the locally bundled tile area.
map.fitBounds(tileBounds, {
  paddingTopLeft: [20, 20],
  paddingBottomRight: [20, 20]
});

function slugifyAreaName(value) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getWasteLabel(color) {
  const labels = {
    green: "Clean",
    yellow: "Moderate Waste",
    orange: "High Waste",
    red: "Critical Waste"
  };

  return labels[color] || "Reported Waste";
}

// Build a custom colored Leaflet marker using simple HTML.
function createColorIcon(color) {
  return L.divIcon({
    className: "",
    html: `<div class="waste-marker ${color}"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14]
  });
}

// Build a distinct marker for the user's live location.
function createUserLocationIcon() {
  return L.divIcon({
    className: "",
    html: '<div class="waste-marker user-location-marker"></div>',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14]
  });
}

function createAreaMarkerStyle(color) {
  const palette = {
    green: "#2e7d32",
    yellow: "#f9a825",
    orange: "#ef6c00",
    red: "#c62828"
  };

  return {
    radius: 8,
    fillColor: palette[color] || "#2563eb",
    color: "#ffffff",
    weight: 2,
    opacity: 1,
    fillOpacity: 0.95
  };
}

function addChatMessage(role, text) {
  const message = document.createElement("div");
  message.className = `chat-message ${role}`;
  message.innerHTML = `<p>${text}</p>`;
  chatbotMessages.appendChild(message);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function flyToAreaByName(areaName) {
  const area = majorAreasData.find((item) => item.name.toLowerCase() === areaName.toLowerCase());

  if (!area) {
    return false;
  }

  const marker = majorAreaMarkers.get(area.slug);
  map.flyTo(area.coords, 14.5, {
    duration: 1.2
  });

  if (marker) {
    setTimeout(() => marker.openPopup(), 500);
  }

  return true;
}

function openReportWithGuide() {
  openReportModal();
  addChatMessage("bot", "Start with the area name, choose current or specified location, upload an image, then pick the waste level before submitting.");
}

function getAreasByBaseColor(color) {
  return majorAreasData.filter((area) => getAreaStatus(area).color === color);
}

function answerChatPrompt(prompt) {
  const normalizedPrompt = prompt.trim().toLowerCase();

  if (!normalizedPrompt) {
    return;
  }

  addChatMessage("user", prompt);

  if (normalizedPrompt.includes("report") && normalizedPrompt.includes("how")) {
    openReportWithGuide();
    return;
  }

  if (normalizedPrompt.includes("current location")) {
    addChatMessage("bot", currentUserCoords
      ? "Location is active. Use 'Report Waste', keep 'Use current location' selected, and your report will be placed at your live position."
      : "Location is not active yet. Allow browser geolocation, then keep 'Use current location' selected in the report form.");
    return;
  }

  if (normalizedPrompt.includes("critical")) {
    const criticalAreas = getAreasByBaseColor("red").map((area) => area.name);
    addChatMessage("bot", `Critical hotspots currently highlighted include ${criticalAreas.join(", ")}.`);
    if (criticalAreas[0]) {
      flyToAreaByName(criticalAreas[0]);
    }
    return;
  }

  if (normalizedPrompt.includes("clean") || normalizedPrompt.includes("green")) {
    addChatMessage("bot", "Green means clean, yellow means moderate waste, orange means high waste, and red means critical waste.");
    return;
  }

  if (normalizedPrompt.includes("take me to") || normalizedPrompt.includes("go to") || normalizedPrompt.includes("show")) {
    const matchedArea = majorAreasData.find((area) => normalizedPrompt.includes(area.name.toLowerCase()));

    if (matchedArea) {
      flyToAreaByName(matchedArea.name);
      addChatMessage("bot", `Taking you to ${matchedArea.name}. I also opened its area marker so you can see the trivia and report summary.`);
      return;
    }
  }

  const exactArea = majorAreasData.find((area) => normalizedPrompt.includes(area.name.toLowerCase()));
  if (exactArea) {
    const status = getAreaStatus(exactArea);
    flyToAreaByName(exactArea.name);
    addChatMessage("bot", `${exactArea.name} is currently marked as ${status.level} with ${status.reportCount} community report${status.reportCount === 1 ? "" : "s"}.`);
    return;
  }

  if (normalizedPrompt.includes("help")) {
    addChatMessage("bot", "You can ask me things like 'Take me to Whitefield', 'How do I report waste?', 'Show critical areas', or just type an area name.");
    return;
  }

  addChatMessage("bot", "I can help with area navigation, report guidance, and waste-level questions. Try typing an area like 'Koramangala' or ask 'How do I report waste?'.");
}

function loadStoredReports() {
  const storedReports = localStorage.getItem(STORAGE_KEY);

  if (!storedReports) {
    return [];
  }

  try {
    return JSON.parse(storedReports);
  } catch (error) {
    console.warn("Unable to parse stored waste reports:", error);
    return [];
  }
}

function saveStoredReports(reports) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

function getCoordsForArea(areaName) {
  return areaCoordinateLookup[areaName.trim().toLowerCase()] || null;
}

function getAreaReports(area) {
  return loadStoredReports().filter((report) => slugifyAreaName(report.area) === area.slug);
}

function getAreaStatus(area) {
  const reports = getAreaReports(area);

  if (reports.length === 0) {
    return {
      color: area.baseColor,
      level: area.baseLevel,
      reportCount: 0
    };
  }

  const latestReport = reports[reports.length - 1];
  return {
    color: latestReport.color,
    level: getWasteLabel(latestReport.color),
    reportCount: reports.length
  };
}

function createReportPopup(report) {
  const imageHtml = report.image
    ? `<img src="${report.image}" alt="Reported waste" style="width: 100%; max-width: 220px; border-radius: 12px; margin-top: 10px;">`
    : "";

  return `
    <strong>${report.area}</strong><br>
    Waste Level: ${getWasteLabel(report.color)}
    ${imageHtml}
  `;
}

function createMajorAreaPopup(area) {
  const status = getAreaStatus(area);
  const currentTriviaIndex = triviaIndexes.get(area.slug) || 0;

  return `
    <div class="area-popup">
      <strong>${area.name}</strong><br>
      Current Status: ${status.level}<br>
      Community Reports: ${status.reportCount}
      <div class="trivia-card">
        <div class="trivia-title">Quick Trivia</div>
        <p class="trivia-text" data-trivia-text-for="${area.slug}">${area.trivia[currentTriviaIndex]}</p>
        <button class="trivia-button" type="button" data-area-slug="${area.slug}">Next trivia</button>
      </div>
    </div>
  `;
}

function addReportMarker(report) {
  L.marker(report.coords, { icon: createColorIcon(report.color) })
    .addTo(map)
    .bindPopup(createReportPopup(report));
}

function addMajorAreaMarkers() {
  majorAreasData.forEach((area) => {
    area.slug = slugifyAreaName(area.name);
    triviaIndexes.set(area.slug, 0);

    const status = getAreaStatus(area);
    const marker = L.circleMarker(area.coords, createAreaMarkerStyle(status.color))
      .addTo(map)
      .bindPopup(createMajorAreaPopup(area));

    majorAreaMarkers.set(area.slug, marker);
  });
}

function refreshMajorAreaMarkers() {
  majorAreasData.forEach((area) => {
    const marker = majorAreaMarkers.get(area.slug);

    if (!marker) {
      return;
    }

    const status = getAreaStatus(area);
    marker.setStyle(createAreaMarkerStyle(status.color));
    marker.getPopup().setContent(createMajorAreaPopup(area));
  });
}

function openReportModal() {
  reportModal.classList.remove("hidden");
  reportModal.setAttribute("aria-hidden", "false");
}

function closeReportModal() {
  reportModal.classList.add("hidden");
  reportModal.setAttribute("aria-hidden", "true");
  reportForm.reset();
  imagePreview.src = "";
  imagePreview.classList.add("hidden");
  reportError.textContent = "";
  reportError.classList.add("hidden");
  customLocationFields.classList.add("hidden");
}

function updateLocationModeFields() {
  const selectedMode = document.querySelector('input[name="location-mode"]:checked')?.value;
  const isCustomMode = selectedMode === "custom";

  customLocationFields.classList.toggle("hidden", !isCustomMode);
}

// Render curated major Bengaluru areas with trivia and evolving report counts.
addMajorAreaMarkers();

// Restore locally stored user reports when the page opens.
loadStoredReports().forEach((report) => {
  addReportMarker(report);
});
refreshMajorAreaMarkers();

// Request the user's current position and show it on the map.
if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const userCoords = [
        position.coords.latitude,
        position.coords.longitude
      ];

      currentUserCoords = userCoords;

      L.marker(userCoords, { icon: createUserLocationIcon() })
        .addTo(map)
        .bindPopup("You are here")
        .openPopup();

      map.setView(userCoords, 16);
    },
    (error) => {
      console.warn("Geolocation unavailable:", error.message);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
}

// Preview the uploaded image before submission.
reportImageInput.addEventListener("change", () => {
  const [file] = reportImageInput.files;

  if (!file) {
    imagePreview.src = "";
    imagePreview.classList.add("hidden");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    imagePreview.src = reader.result;
    imagePreview.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

locationModeInputs.forEach((input) => {
  input.addEventListener("change", updateLocationModeFields);
});

reportButton.addEventListener("click", openReportModal);
closeModalButton.addEventListener("click", closeReportModal);
reportModal.addEventListener("click", (event) => {
  if (event.target.dataset.closeModal === "true") {
    closeReportModal();
  }
});

map.getContainer().addEventListener("click", (event) => {
  const triviaButton = event.target.closest(".trivia-button");

  if (!triviaButton) {
    return;
  }

  const { areaSlug } = triviaButton.dataset;
  const area = majorAreasData.find((item) => item.slug === areaSlug);

  if (!area) {
    return;
  }

  const currentIndex = triviaIndexes.get(areaSlug) || 0;
  const nextIndex = (currentIndex + 1) % area.trivia.length;
  const triviaText = map.getContainer().querySelector(`[data-trivia-text-for="${areaSlug}"]`);

  triviaIndexes.set(areaSlug, nextIndex);

  if (triviaText) {
    triviaText.textContent = area.trivia[nextIndex];
  }
});

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const prompt = chatbotInput.value.trim();

  if (!prompt) {
    return;
  }

  answerChatPrompt(prompt);
  chatbotInput.value = "";
});

chatbotChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    answerChatPrompt(chip.dataset.chatPrompt || "");
  });
});

chatbotToggle.addEventListener("click", () => {
  chatbotPanel.classList.toggle("minimized");
  chatbotToggle.textContent = chatbotPanel.classList.contains("minimized") ? "+" : "−";
});

chatbotHeader.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button")) {
    return;
  }

  const panelRect = chatbotPanel.getBoundingClientRect();
  chatbotDragState = {
    offsetX: event.clientX - panelRect.left,
    offsetY: event.clientY - panelRect.top
  };

  chatbotPanel.style.left = `${panelRect.left}px`;
  chatbotPanel.style.top = `${panelRect.top}px`;
  chatbotPanel.style.right = "auto";
  chatbotPanel.style.bottom = "auto";
  chatbotHeader.setPointerCapture(event.pointerId);
});

chatbotHeader.addEventListener("pointermove", (event) => {
  if (!chatbotDragState) {
    return;
  }

  const nextLeft = Math.max(8, Math.min(window.innerWidth - chatbotPanel.offsetWidth - 8, event.clientX - chatbotDragState.offsetX));
  const nextTop = Math.max(8, Math.min(window.innerHeight - chatbotPanel.offsetHeight - 8, event.clientY - chatbotDragState.offsetY));

  chatbotPanel.style.left = `${nextLeft}px`;
  chatbotPanel.style.top = `${nextTop}px`;
});

chatbotHeader.addEventListener("pointerup", (event) => {
  chatbotDragState = null;
  chatbotHeader.releasePointerCapture(event.pointerId);
});

// Save a new waste report locally and place it using current or specified area location.
reportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  reportError.textContent = "";
  reportError.classList.add("hidden");

  const selectedMode = document.querySelector('input[name="location-mode"]:checked')?.value;
  const areaName = reportAreaInput.value.trim();
  let reportCoords;

  if (selectedMode === "custom") {
    reportCoords = getCoordsForArea(areaName);

    if (!reportCoords) {
      reportError.textContent = "Area not found in the Bengaluru lookup yet. Try major areas like Indiranagar, Whitefield, Koramangala, Jayanagar, Bellandur, or Hebbal.";
      reportError.classList.remove("hidden");
      return;
    }
  } else if (currentUserCoords) {
    reportCoords = currentUserCoords;
  } else {
    const mapCenter = map.getCenter();
    reportCoords = [mapCenter.lat, mapCenter.lng];
  }

  const report = {
    name: `User Report ${Date.now()}`,
    area: areaName,
    color: wasteLevelSelect.value,
    coords: reportCoords,
    image: imagePreview.src || "",
    createdAt: new Date().toISOString()
  };

  const reports = loadStoredReports();
  reports.push(report);
  saveStoredReports(reports);
  addReportMarker(report);
  refreshMajorAreaMarkers();
  closeReportModal();
});

updateLocationModeFields();
