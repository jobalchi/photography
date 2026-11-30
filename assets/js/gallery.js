"use strict";

const toggle = document.querySelector(".gallery-toggle");
const albumGrid = document.querySelector(".photo-grid");
const expandedGallery = document.querySelector("#expanded-photos");
const albums = Array.from(albumGrid.querySelectorAll(".photo-card"), (card) => ({
  card,
  section: document.getElementById(card.dataset.album)
}));

if (albums.length > 0) {
  toggle.hidden = false;

  toggle.addEventListener("click", () => {
    const expanded = expandedGallery.hidden;
    expandedGallery.hidden = !expanded;
    albumGrid.hidden = expanded;
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.textContent = expanded ? "Collapse photos" : "Expand photos";
  });
}

const dialog = document.querySelector(".lightbox");

if (typeof dialog.showModal === "function") {
  const title = dialog.querySelector("#lightbox-title");
  const image = dialog.querySelector("img");
  const camera = dialog.querySelector(".lightbox-camera");
  const counter = dialog.querySelector(".lightbox-count");
  const stepButtons = Array.from(dialog.querySelectorAll("[data-step]"));
  let photos = [];
  let activeIndex = 0;
  let opener;

  function showPhoto(index) {
    activeIndex = (index + photos.length) % photos.length;
    const photo = photos[activeIndex];
    image.alt = photo.querySelector("img").alt;
    image.src = photo.href;
    counter.textContent = `${activeIndex + 1} / ${photos.length}`;
  }

  for (const { card, section } of albums) {
    const cover = card.querySelector(".photo-link");
    const albumPhotos = Array.from(section.querySelectorAll(".expanded-photo"));
    const albumTitle = cover.querySelector(".album-label").textContent.trim();

    function openAlbum(event, index) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      photos = albumPhotos;
      opener = event.currentTarget;
      title.textContent = albumTitle;
      camera.textContent = card.dataset.camera;
      camera.hidden = !camera.textContent;
      stepButtons.forEach((button) => { button.disabled = photos.length < 2; });
      showPhoto(index);
      dialog.showModal();
    }

    cover.addEventListener("click", (event) => openAlbum(event, 0));
    albumPhotos.forEach((photo, index) => {
      photo.addEventListener("click", (event) => openAlbum(event, index));
    });
  }

  for (const button of stepButtons) {
    button.addEventListener("click", () => showPhoto(activeIndex + Number(button.dataset.step)));
  }
  dialog.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showPhoto(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    image.removeAttribute("src");
    opener?.focus({ preventScroll: true });
  });
}
