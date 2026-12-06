// Central place for placeholder pet photography.
const dogUnsplash = (w, h, id) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;
const catUnsplash = (w, h, id) => `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

const DOG_PHOTOS = [
  "1551717743-49959800b1f6",
  "1561037404-61cd46aa615b",
  "1587300003388-59208cc962cb",
  "1551717743-49959800b1f6",
  "1561037404-61cd46aa615b",
  "1587300003388-59208cc962cb",
  "1551717743-49959800b1f6",
  "1561037404-61cd46aa615b",
  "1587300003388-59208cc962cb",
  "1551717743-49959800b1f6",
  "1561037404-61cd46aa615b",
  "1587300003388-59208cc962cb",
  "1551717743-49959800b1f6",
  "1561037404-61cd46aa615b",
  "1587300003388-59208cc962cb"
];
const CAT_PHOTOS = [
  "1514888286974-6c03e2ca1dba",
  "1573865526739-10659fec78a5",
  "1495360010541-f48722b34fc6",
  "1526336024174-e58f5cdd8e13",
  "1519052537078-e6302a4968d4",
  "1536590158209-e9d615d525e4",
  "1514888286974-6c03e2ca1dba",
  "1573865526739-10659fec78a5",
  "1495360010541-f48722b34fc6"
];

export const DOG_IDS = [5, 6, 7, 40, 42, 44, 45, 46, 48, 60, 61, 62, 64, 66, 68];
export const CAT_IDS = CAT_PHOTOS;

export function dogPhoto(width, height, slot) {
  const id = slot != null ? DOG_PHOTOS[slot % DOG_PHOTOS.length] : DOG_PHOTOS[0];
  return dogUnsplash(width, height, id);
}

export function catPhoto(width, height, slot) {
  const id = slot != null ? CAT_PHOTOS[slot % CAT_PHOTOS.length] : CAT_PHOTOS[0];
  return catUnsplash(width, height, id);
}

// Last-resort fallbacks if a chosen image ever fails to load in the browser.
export const FALLBACK_DOG = "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=500&h=500&fit=crop&auto=format";
export const FALLBACK_CAT = "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&h=500&fit=crop&auto=format";

// Attach to an <img onError={...}> so a failed load swaps to a guaranteed
// working photo of the right species instead of showing a broken image.
export function petImgFallback(species) {
  const fallback = species === "Cat" ? FALLBACK_CAT : FALLBACK_DOG;
  return (e) => {
    if (e.target.dataset.fallbackApplied) return;
    e.target.dataset.fallbackApplied = "true";
    e.target.onerror = null; // avoid any retry loop
    e.target.src = fallback;
  };
}
