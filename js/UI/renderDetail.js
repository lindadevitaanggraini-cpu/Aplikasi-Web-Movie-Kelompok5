import { getPosterUrl } from './uiHelpers.js';
import { watchlistStore } from '../state/watchlistStore.js';

export function renderDetail(movie, containerEl) {
  const isSaved = watchlistStore.isSaved(movie.imdbID);

  containerEl.innerHTML = `
    <div class="detail-layout">
      <img src="${getPosterUrl(movie.Poster)}" alt="${movie.Title}" class="detail-poster" />
      <div class="detail-info">
        <h1>${movie.Title} <span>(${movie.Year})</span></h1>
        <div class="meta-tags">
          <span>⭐ ${movie.imdbRating !== 'N/A' ? movie.imdbRating + '/10' : 'N/A'}</span>
          <span>${movie.Runtime}</span>
          <span>${movie.Rated}</span>
          <span>${movie.Genre}</span>
        </div>
        <p class="plot">${movie.Plot}</p>
        <ul class="credits" style="list-style: none; margin-bottom: 1.5rem; display: grid; gap: 0.5rem;">
          <li><strong>Sutradara:</strong> ${movie.Director}</li>
          <li><strong>Pemeran:</strong> ${movie.Actors}</li>
          <li><strong>Bahasa:</strong> ${movie.Language}</li>
          <li><strong>Penghargaan:</strong> ${movie.Awards}</li>
        </ul>
        <button id="detail-watchlist-btn" class="btn-watchlist large ${isSaved ? 'saved' : ''}">
          ${isSaved ? '✓ Tersimpan di Watchlist' : '+ Tambah ke Watchlist'}
        </button>
      </div>
    </div>
  `;

  const btn = containerEl.querySelector('#detail-watchlist-btn');
  btn.addEventListener('click', () => {
    const nowSaved = watchlistStore.toggle(movie);
    btn.textContent = nowSaved ? '✓ Tersimpan di Watchlist' : '+ Tambah ke Watchlist';
    btn.classList.toggle('saved', nowSaved);
  });
}