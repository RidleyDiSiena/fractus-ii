const slicePalette = document.querySelector("#julia-slice-palette");
const sliceImages = document.querySelectorAll("[data-slice-stem]");
const paletteKeys = document.querySelectorAll("[data-palette-key]");

function showSlicePalette() {
  const palette = slicePalette.value;
  const suffix = palette === "particle" ? "" : `-${palette}`;
  for (const image of sliceImages) {
    const path = `${image.dataset.sliceStem}${suffix}.webp`;
    image.src = path;
    image.parentElement.href = path;
  }
  for (const key of paletteKeys) {
    key.hidden = key.dataset.paletteKey !== palette;
  }
}

slicePalette.addEventListener("change", showSlicePalette);
showSlicePalette();
