// Shown when a post's picture cannot be loaded (broken link, slow network)
const PLACEHOLDER =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2ff"/><stop offset="1" stop-color="#f5f3ff"/></linearGradient></defs><rect width="1200" height="750" fill="url(#g)"/><g fill="none" stroke="#a5b4fc" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" transform="translate(510 285)"><rect x="0" y="0" width="180" height="140" rx="18"/><circle cx="55" cy="45" r="16"/><path d="M0 115l55-50 45 40 30-25 50 45"/></g></svg>`,
  );

export function onImageError(e) {
  if (e.currentTarget.src !== PLACEHOLDER) e.currentTarget.src = PLACEHOLDER;
}
