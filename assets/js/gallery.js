"use strict";

const filters = document.querySelector(".filters");
const filterButtons = Array.from(filters.querySelectorAll("button"));
const cards = Array.from(document.querySelectorAll(".photo-card"));
const status = document.querySelector("#gallery-status");

if (cards.length > 0 && filterButtons.length > 1) {
  filters.hidden = false;

  for (const button of filterButtons) {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      filterButtons.forEach((filter) => filter.setAttribute("aria-pressed", String(filter === button)));
      cards.forEach((card) => {
        card.hidden = category !== "all" && card.dataset.category !== category;
      });
      const count = cards.filter((card) => !card.hidden).length;
      const message = count === 1 ? "1 photograph" : `${count} photographs`;
      status.textContent = `${message} shown`;
    });
  }
}

const dialog = document.querySelector(".lightbox");

if (typeof dialog.showModal === "function") {
  const title = dialog.querySelector("#lightbox-title");
  const caption = dialog.querySelector(".lightbox-caption");
  const image = dialog.querySelector("img");
  const counter = dialog.querySelector(".lightbox-count");
  const stepButtons = Array.from(dialog.querySelectorAll("[data-step]"));
  let visibleLinks = [];
  let activeIndex = 0;
  let opener;

  function showPhoto(index) {
    activeIndex = (index + visibleLinks.length) % visibleLinks.length;
    const link = visibleLinks[activeIndex];
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    title.textContent = link.dataset.title;
    caption.textContent = link.dataset.caption;
    counter.textContent = `${activeIndex + 1} / ${visibleLinks.length}`;
    stepButtons.forEach((button) => { button.disabled = visibleLinks.length < 2; });
  }

  for (const card of cards) {
    const link = card.querySelector(".photo-link");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      visibleLinks = cards.filter((item) => !item.hidden).map((item) => item.querySelector(".photo-link"));
      opener = link;
      showPhoto(visibleLinks.indexOf(link));
      dialog.showModal();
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
