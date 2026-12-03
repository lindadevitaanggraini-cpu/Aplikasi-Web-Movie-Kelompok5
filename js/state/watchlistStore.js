const STORAGE_KEY = 'vanilla_movie_watchlist';

export const watchlistStore = {
  getWatchlist() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveWatchlist(watchlist) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  },

  toggle(movie) {
    let watchlist = this.getWatchlist();
    const exists = watchlist.some(item => item.imdbID === movie.imdbID);
    
    if (exists) {
      watchlist = watchlist.filter(item => item.imdbID !== movie.imdbID);
    } else {
      watchlist.push(movie);
    }
    
    this.saveWatchlist(watchlist);
    return !exists; // Mengembalikan status baru (true jika tersimpan)
  },

  isSaved(imdbId) {
    const watchlist = this.getWatchlist();
    return watchlist.some(item => item.imdbID === imdbId);
  }
};