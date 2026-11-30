import { CONFIG } from '../config.js';

export const movieApi = {
  async searchMovies(query, page = 1, type = '') {
    const url = new URL(CONFIG.BASE_URL);
    url.searchParams.set('apikey', CONFIG.API_KEY);
    url.searchParams.set('s', query);
    url.searchParams.set('page', page);
    if (type) url.searchParams.set('type', type);

    const response = await fetch(url.toString());
    const data = await response.json();

    if (data.Response === 'False') {
      throw new Error(data.Error || 'Film tidak ditemukan.');
    }
    return data;
  },

  async getMovieDetail(imdbId) {
    const url = new URL(CONFIG.BASE_URL);
    url.searchParams.set('apikey', CONFIG.API_KEY);
    url.searchParams.set('i', imdbId);
    url.searchParams.set('plot', 'full');

    const response = await fetch(url.toString());
    const data = await response.json();

    if (data.Response === 'False') {
      throw new Error(data.Error || 'Detail film gagal dimuat.');
    }
    return data;
  }
};