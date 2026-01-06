"use strict";

// Handel Mobile Menu
const sidebarToggle = document.getElementById("sidebar-toggle");
const sideBar = document.getElementById("sidebar");
sidebarToggle.addEventListener("click", function (e) {
  sideBar.classList.add("sidebar-open");
  e.stopPropagation();
});

sideBar.addEventListener("click", function (e) {
  e.stopPropagation();
});
window.addEventListener("click", function (e) {
  sideBar.classList.remove("sidebar-open");
});

const html = {
  loadDateBtn: document.getElementById("load-date-btn"),
  apodDateInput: document.getElementById("apod-date-input"),
  inputDate: document.getElementById("today-date"),
  todayApodBtn: document.getElementById("today-apod-btn"),
  // insert data
  apodDate: document.getElementById("apod-date"),
  apodImage: document.getElementById("apod-image"),
  apodTitle: document.getElementById("apod-title"),
  apodExplanation: document.getElementById("apod-explanation"),
  apodCopyright: document.getElementById("apod-copyright"),
  apodDateDetail: document.getElementById("apod-date-detail"),
  apodDateInfo: document.getElementById("apod-date-info"),
  apodMediaType: document.getElementById("apod-media-type"),

  apodLoading: document.getElementById("apod-loading"),
};
html.loadDateBtn.addEventListener("click", loadBtn);

function loadBtn() {
  const q = document.getElementById("apod-loading");
  q.classList.remove("hidden");
  html.apodImage.classList.add("hidden");

  setHtmlData(html.apodDateInput.value);
  if (setHtmlData(html.apodDateInput.value)) {
    q.classList.add("hidden");
    html.apodImage.classList.remove("hidden");
  }
}

function setLoadingDataToHtml() {
  html.apodDate.textContent = `Astronomy Picture of the Day - loading...`;
  html.apodTitle.textContent = "loading....";
  html.apodCopyright.textContent = "loading...";
  html.apodExplanation.textContent = "loading...";
  html.apodDateDetail.textContent = "loading....";
  html.apodDateInfo.textContent = "loading....";
  html.apodMediaType.textContent = "loading....";
  html.apodLoading.classList.remove("hidden");
}

function setFalidDataToHtml() {
  html.apodImage.nextElementSibling.classList.remove("hidden");
  // html.apodLoading.classList.add("hidden");
  html.apodDate.textContent = `Astronomy Picture of the Day - Falied...`;
  html.apodTitle.textContent = "Falied....";
  html.apodCopyright.textContent = "Falied...";
  html.apodExplanation.textContent = "Falied...";
  html.apodDateDetail.textContent = "Falied....";
  html.apodDateInfo.textContent = "Falied....";
  html.apodMediaType.textContent = "Falied....";

  html.apodLoading.innerHTML = `
            <i class="fas fa-exclamation-triangle text-4xl text-red-400 mb-4"></i>
            <p class="text-slate-400">Failed to load today's image</p>
            <p class="text-slate-500 text-sm mt-2">Please try again later</p>
        `;
}
async function setHtmlData(s) {
  const data = await getTodaySpaceDate(s);
  html.apodDate.textContent = `Astronomy Picture of the Day - ${formatDate(s)}`;
  html.apodImage.src = data.url;
  html.apodTitle.textContent = data.title || "aca";
  html.apodCopyright.textContent = data.copyright;
  html.apodExplanation.textContent = data.explanation;
  html.apodDateDetail.textContent = formatAPIDate(data.date);
  html.apodDateInfo.textContent = formatAPIDate(data.date);
  html.apodMediaType.textContent = data.media_type;
}

function todayBtn() {
  inputChangeDate(formatAPIDate(todayDate));
  setHtmlData(formatAPIDate(todayDate));
}

html.todayApodBtn.addEventListener("click", todayBtn);
// Handel date input
// اول ما الموقع يشتغل يحط تاريخ النهاره في ال input
const todayDate = new Date();
const todayDateAPI = formatDate(todayDate);
html.inputDate.value = todayDateAPI;
html.inputDate.textContent = todayDateAPI;
// apod api
getTodaySpaceDate(formatAPIDate(todayDate));
// launches api 
setLaunchData();

html.apodDateInput.setAttribute("max", `${formatAPIDate(todayDate)}`);
html.apodDateInput.setAttribute("value", `${formatAPIDate(todayDate)}`);


function inputChangeDate(d) {
  const newDate = formatDate(d);
  html.inputDate.innerHTML = newDate;
}

html.apodDateInput.addEventListener("change", (_) =>
  inputChangeDate(html.apodDateInput.value)
);


// apod api
async function getTodaySpaceDate(d) {
  const date = new Date(d);
  const apiDate = formatAPIDate(date);
  const myToken = "stkOW2IhHztVjnz4JhZNsjAdIwzICnktBmzHihqv";
  setLoadingDataToHtml();
  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?date=${apiDate}&api_key=${myToken}`
    );

    if (response.ok) {
      const data = await response.json();
      setHtmlData(data);
    }

    if (!response.ok) {
      setFalidDataToHtml();
    }
  } catch (error) {
    setFalidDataToHtml();
  }
}

// functions
function formatDate(d) {
  const newDate = new Date(d);
  const formatedDate = newDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return formatedDate;
}
function formatAPIDate(d) {
  const date = new Date(d);
  return date.toISOString().split("T")[0];
}


// .......................................................

const todayInSpace = document.getElementById("today-in-space");
const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.stopPropagation();
    links.forEach((s) => {
      s.classList.remove("bg-blue-500/10", "text-blue-400");
      s.classList.add("text-slate-300", "hover:bg-slate-800");
    });
    link.classList.add("bg-blue-500/10", "text-blue-400");
    link.classList.remove("text-slate-300", "hover:bg-slate-800");

    sections.forEach((section) => {
      section.classList.add("hidden");
    });

    const target = link.getAttribute("data-section");

    document
      .querySelector(`section[data-section="${target}"]`)
      .classList.remove("hidden");
  });
});

let planetGrid = document.getElementById("planets-grid");
const planetCard = document.querySelectorAll(".planet-card");


// planets api
async function getPlanetData(name) {
  try {
    const response = await fetch(
      `https://solar-system-opendata-proxy.vercel.app/api/planets`
    );

    if (response.ok) {
      const data = await response.json();
      const sa = data.bodies.find((p) => {
        return p.englishName.toLowerCase() == name;
      });
      return sa;
    }
  } catch (error) {
    console.log(error);
  }
}


planetCard.forEach((planet) => {
  planet.addEventListener("click", async function () {
    const planetName = planet.getAttribute("data-planet-id").toLowerCase();
    const data = await getPlanetData(planetName);
    setPlanetData(data);
  });
});

async function setPlanetData(data) {
  if (!data) {
    planetGrid.innerHTML = `
    <div class="col-span-full text-center py-8">
    <i class="fas fa-exclamation-triangle text-red-400 text-4xl mb-4"></i>
    <p class="text-slate-400">Failed to load planets data. Please try again later.</p>
    </div>
    `;
    return;
  }

setHtmlPlanetsData(data);

}


function setHtmlPlanetsData(data){
  const planetDetailImage = document.getElementById("planet-detail-image");
  
  const planetDetailName = document.getElementById("planet-detail-name");
  const planetDetailDescription = document.getElementById(
    "planet-detail-description"
  );
  const planetDiscoverer = document.getElementById("planet-discoverer");
  const planetDiscoveryDate = document.getElementById("planet-discovery-date");
  const planetBodyType = document.getElementById("planet-body-type");
  const planetVolume = document.getElementById("planet-volume");
  const planetMass = document.getElementById("planet-mass");
  const planetOrbitalPeriod = document.getElementById("planet-orbital-period");
  const planetRotation = document.getElementById("planet-rotation");
  const planetMoons = document.getElementById("planet-moons");
  const planetGravity = document.getElementById("planet-gravity");
  const planetDensity = document.getElementById("planet-density");


  planetDetailDescription.textContent = data.description;
  planetDiscoverer.textContent = data.discoveredBy || "Known since antiquity";
  planetDiscoveryDate.textContent = data.discoveryDate || "Ancient times";
  planetBodyType.textContent = data.bodyType;

  planetDetailImage.src = data.image;
  planetDetailName.textContent = data.englishName;
  planetVolume.textContent =
    `${data.vol.volValue} x ${data.vol.volExponent} km³` || "unKnown";
  planetMass.textContent =
    `${data.mass.massValue} x ${data.mass.massExponent} km³` || "unKnown";
  planetDensity.textContent = data.sideralRotation || "unKnown";
  planetOrbitalPeriod.textContent = data.density;
  planetRotation.textContent = data.sideralOrbit;
  planetMoons.textContent = data.moons ? data.moons.length : 0;
  planetGravity.textContent = `${data.gravity}  m/s²`;
}


// launches api

async function getLaunches() {
  const link = `https://ll.thespacedevs.com/2.3.0/launches/upcoming`;
  const limit = 10;
  try {
    const response = await fetch(`${link}?limit=${limit}`);

    if (response.ok) {

      const data = await response.json();
      const res = data.results;
      return res;
    }
  } catch (error) {
    console.log("error : ", error);
  }
}




function daysUntil(targetDateStr) {
  const targetDate = new Date(targetDateStr);
  const today = new Date();
  let diffTime = targetDate - today;
  if (diffTime < 0) diffTime = 0;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
async function setLaunchData() {
  const launchesGrid = document.getElementById("launches-grid");
  const d = await getLaunches();
  let box = "";
  const sortedByNet = d.sort((a, b) => new Date(a.net) - new Date(b.net));
  const firstObj = d.shift();
  const featuredLaunch = document.getElementById("featured-launch");

  if (firstObj) {
    featuredLaunch.innerHTML = `<div
            class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
            <div
              class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
            </div>
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
              <div class="flex flex-col justify-between">
                <div>
                  <div class="flex items-center gap-3 mb-4">
                    <span
                      class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                      <i class="fas fa-star"></i>
                      Featured Launch
                    </span>
                    <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                      Go
                    </span>
                  </div>
                  <h3 class="text-3xl font-bold mb-3 leading-tight">
                    ${firstObj.name}
                  </h3>
                  <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                    <div class="flex items-center gap-2">
                      <i class="fas fa-building"></i>
                      <span>
                      ${firstObj.image.credit}
                      </span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-rocket"></i>
                      <span>${firstObj.rocket.configuration.name}
                      </span>
                    </div>
                  </div>
                  <div
                    class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                    <i class="fas fa-clock text-2xl text-blue-400"></i>
                    <div>
                      <p class="text-2xl font-bold text-blue-400">${daysUntil(firstObj.net)}</p>
                      <p class="text-xs text-slate-400">Days Until Launch</p>
                    </div>
                  </div>
                  <div class="grid xl:grid-cols-2 gap-4 mb-6">
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-calendar"></i>
                        Launch Date
                        
                      </p>
                      <p class="font-semibold">${new Date(
                        firstObj.net
                      ).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-clock"></i>
                        Launch Time
                      </p>
                      
                      <p class="font-semibold">${new Date(
                        firstObj.net
                      ).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                        timeZone: "UTC",
                        timeZoneName: "short",
                      })}
                      </p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-map-marker-alt"></i>
                        Location
                      </p>
                      <p class="font-semibold text-sm">${
                        firstObj.pad.location.name
                      }</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-globe"></i>
                        Country
                      </p>
                      <p class="font-semibold">${
                        firstObj.mission.agencies[0].country[0].name
                      }</p>
                    </div>
                  </div>
                  <p class="text-slate-300 leading-relaxed mb-6">
                    ${firstObj.mission.description}
                  </p>
                </div>
                <div class="flex flex-col md:flex-row gap-3">
                  <button
                    class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    onclick="window.open('${firstObj.url}')">
                    <i class="fas fa-info-circle"></i>
                    View Full Details
                  </button>
                  <div class="icons self-end md:self-center">
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="far fa-heart"></i>
                    </button>
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="fas fa-bell"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative">
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                  <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                  
                  <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800">
                     <img src="${
                       firstObj.image.thumbnail_url
                     }"class="w-full h-full"  alt="">
                  </div>
                  <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>`;
  } else {
    featuredLaunch.innerHTML = ` <div class="col-span-full text-center py-8">
    <i class="fas fa-exclamation-triangle text-red-400 text-4xl mb-4"></i>
    <p class="text-slate-400">Failed to load Launches data. Please try again later.</p>
    </div>`;
  }
  d.forEach((e) => {
    
      box += `<div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center overflow-hidden justify-center">
 <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800 ">
                     <img src="${
                       e.image.thumbnail_url
                     }"class="w-full h-full"  alt="">
                  </div>              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                  Go
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  ${e.name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${e.image.credit}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${new Date(
                        e.net
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${new Date(
                        e.net
                      ).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                        timeZone: "UTC",
                        timeZoneName: "short",
                      })}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${e.rocket.configuration.name}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${e.pad.location.name}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button onclick="window.open(${e.url})"
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>`;
    } 
  );
    
    launchesGrid.innerHTML = box;
}
  
