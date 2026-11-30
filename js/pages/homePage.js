import { movieApi } from '../Api/movieApi.js';
import { renderMovies } from '../UI/renderMovies.js';
import { showLoader, showError } from '../UI/uiHelpers.js';

export async function initHomePage() {
  const searchInput = document.getElementById('search-input');
  const typeSelect = document.getElementById('type-select');
  const searchForm = document.getElementById('search-form');
  const gridContainer = document.getElementById('movie-grid');
  const resultInfo = document.getElementById('result-info');

  async function loadMovies(query, type = '', page = 1) {
    showLoader(gridContainer, 'Mencari film...');
    try {
      const data = await movieApi.searchMovies(query, page, type);
      resultInfo.textContent = `Menampilkan hasil untuk "${query}"`;
      renderMovies(data.Search, gridContainer);
    } catch (err) {
      gridContainer.innerHTML = '';
      showError(gridContainer, err.message);
      resultInfo.textContent = '';
    }
  }

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    const type = typeSelect ? typeSelect.value : '';
    if (query) {
      loadMovies(query, type);
    }
  });
}