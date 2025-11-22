function searchMeal() {
  const query = document.getElementById("search").value.trim();
  if (!query) {
    alert("Hãy nhập tên món ăn!");
    return;
  }

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const resultsDiv = document.getElementById("results");
      resultsDiv.innerHTML = ""; // Xóa kết quả cũ

      if (!data.meals) {
        resultsDiv.innerHTML = "<p>Không tìm thấy món ăn!</p>";
        return;
      }

      data.meals.forEach(meal => {
        const html = `
          <div class="meal">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <h3>${meal.strMeal}</h3>
          </div>
        `;
        resultsDiv.insertAdjacentHTML("beforeend", html);
      });
    })
    .catch(err => {
      console.error(err);
      alert("Có lỗi khi tải dữ liệu!");
    });
}
