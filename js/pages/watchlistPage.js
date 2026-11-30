import { watchlistStore } from '../state/watchlistStore.js';
import { renderMovies } from '../UI/renderMovies.js';

export function initWatchlistPage() {
  const container = document.getElementById('watchlist-grid');
  const titleEl = document.getElementById('watchlist-title');

  function loadWatchlist() {
    const watchlist = watchlistStore.getWatchlist();
    if (titleEl) titleEl.textContent = `Watchlist Saya (${watchlist.length})`;
    
    renderMovies(watchlist, container, () => {
      // Refresh ulang saat item dihapus dari watchlist
      loadWatchlist();
    });
  }

  loadWatchlist();
}