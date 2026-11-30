import { movieApi } from '../Api/movieApi.js';
import { renderDetail } from '../UI/renderDetail.js';
import { showLoader, showError } from '../UI/uiHelpers.js';

export async function initDetailPage() {
  const container = document.getElementById('detail-container');
  const urlParams = new URLSearchParams(window.location.search);
  const movieId = urlParams.get('id');

  if (!movieId) {
    container.innerHTML = '<p>Film tidak valid.</p>';
    return;
  }

  showLoader(container, 'Memuat detail film...');
  try {
    const movie = await movieApi.getMovieDetail(movieId);
    renderDetail(movie, container);
  } catch (err) {
    showError(container, err.message);
  }
}