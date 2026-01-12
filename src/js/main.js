import { getParkData } from "./parkService.mjs";

// Get park data
const parkData = getParkData();

/* -----------------------------
   Update disclaimer link
------------------------------ */
const disclaimerLink = document.querySelector(".disclaimer > a");
disclaimerLink.href = parkData.url;
disclaimerLink.innerHTML = parkData.fullName;

/* ----------------------------
   Update page title
------------------------------ */
document.title = parkData.fullName;

/* -----------------------------
   Update hero image
------------------------------ */
const heroImg = document.querySelector(".hero-banner img");
heroImg.src = parkData.images[0].url;
heroImg.alt = parkData.images[0].altText;

/* -----------------------------
   Hero info template
------------------------------ */
function parkInfoTemplate(info) {
  return `
    <a href="${info.url}" class="hero-banner__title">${info.name}</a>
    <p class="hero-banner__subtitle">
      <span>${info.designation}</span>
      <span>${info.states}</span>
    </p>
  `;
}

/* -----------------------------
   Insert hero info
------------------------------ */
const heroContent = document.querySelector(".hero-banner__content");
heroContent.innerHTML = parkInfoTemplate(parkData);

