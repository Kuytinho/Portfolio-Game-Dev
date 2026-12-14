"use strict";
document.querySelectorAll("[data-diagram]").forEach((diagram) => {
  const output = diagram.querySelector(".diagram-output");
  const buttons = [...diagram.querySelectorAll("button[data-copy]")];
  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    output.textContent = button.dataset.copy;
  }));
});


const instagramButton = document.querySelector("[data-instagram-load]");
if (instagramButton) {
  instagramButton.hidden = false;
  instagramButton.addEventListener("click", () => {
    const container = document.querySelector("#ocean-instagram");
    const open = instagramButton.getAttribute("aria-expanded") === "true";
    container.hidden = open;
    instagramButton.setAttribute("aria-expanded", String(!open));
    instagramButton.textContent = open ? "Show Instagram video" : "Hide Instagram video";
    if (open || container.firstElementChild) return;
    const frame = document.createElement("iframe");
    frame.title = "Jornada Oceânica Instagram post";
    frame.src = "https://www.instagram.com/p/DgN0PeFOLaE/embed/";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    container.append(frame);
  });
}
