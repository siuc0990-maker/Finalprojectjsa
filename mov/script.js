const STUDIO_GHIBLI_API = 'https://ghibliapi.vercel.app/films';

// Khi tải trang xong, tự động gọi API
window.onload = function() {
  loadFilms();
};

// Hàm tải dữ liệu phim
async function loadFilms() {
  try {
    document.getElementById('movieList').innerHTML = '<p>⏳ Đang tải phim...</p>';
    const response = await fetch(STUDIO_GHIBLI_API);
    if (!response.ok) throw new Error('Không thể tải dữ liệu!');
    const data = await response.json();
    renderFilms(data);
  } catch (error) {
    document.getElementById('movieList').innerHTML = `<p>❌ Lỗi khi tải dữ liệu phim!</p>`;
  }
}

// Hiển thị danh sách phim
function renderFilms(films) {
  const html = films.map(film => `
    <div class="movie-card">
      <img src="${film.image}" alt="${film.title}">
      <h3>${film.title}</h3>
      <p><strong>Năm:</strong> ${film.release_date}</p>
      <p><strong>Đạo diễn:</strong> ${film.director}</p>
      <p><strong>Điểm:</strong> ${film.rt_score}</p>
      <p>${film.description}</p>
    </div>
  `).join('');
  
  document.getElementById('movieList').innerHTML = html;
}