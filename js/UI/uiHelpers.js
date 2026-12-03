const FALLBACK_POSTER = 'https://via.placeholder.com/300x450/1e293b/94a3b8?text=No+Poster';

export function getPosterUrl(poster) {
  return poster && poster !== 'N/A' ? poster : FALLBACK_POSTER;
}

export function showLoader(container, text = 'Memuat...') {
  container.innerHTML = `<div class="loader"><p>${text}</p></div>`;
}

export function showError(container, message) {
  container.innerHTML = `<div class="error-banner"><strong>Error:</strong> ${message}</div>`;
}