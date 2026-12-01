const gallery = document.querySelector(".gallery-dialog");
const galleryTitle = gallery.querySelector("#gallery-title");
const galleryImage = gallery.querySelector(".gallery-image");
const galleryCaption = gallery.querySelector(".gallery-caption");
const galleryCount = gallery.querySelector(".gallery-count");
const galleryControls = gallery.querySelector(".gallery-controls");

let screenshots = [];
let activeIndex = 0;
let galleryTrigger = null;

function showScreenshot(index) {
  activeIndex = (index + screenshots.length) % screenshots.length;
  const screenshot = screenshots[activeIndex];

  galleryImage.src = screenshot.getAttribute("href");
  galleryCaption.textContent = screenshot.dataset.caption;
  galleryCount.textContent = `${activeIndex + 1} of ${screenshots.length}`;
}

document.querySelectorAll(".project").forEach((project) => {
  project.addEventListener("click", (event) => {
    const link = event.target.closest(".screen-link, [data-gallery-index]");
    if (!link || typeof gallery.showModal !== "function" || event.button !== 0
        || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    galleryTrigger = link;
    screenshots = [...project.querySelectorAll(".screen-link")];
    const selectedIndex = link.classList.contains("screen-link")
      ? screenshots.indexOf(link)
      : Number(link.dataset.galleryIndex);

    galleryTitle.textContent = project.querySelector("h3").textContent;
    showScreenshot(selectedIndex);
    gallery.showModal();
  });
});

galleryControls.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-step]");
  if (button) {
    showScreenshot(activeIndex + Number(button.dataset.step));
  }
});

gallery.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowLeft":
      event.preventDefault();
      showScreenshot(activeIndex - 1);
      break;
    case "ArrowRight":
      event.preventDefault();
      showScreenshot(activeIndex + 1);
      break;
  }
});

gallery.addEventListener("click", (event) => {
  if (event.target === gallery) {
    gallery.close();
  }
});

gallery.addEventListener("close", () => {
  galleryTrigger?.focus({ preventScroll: true });
});
