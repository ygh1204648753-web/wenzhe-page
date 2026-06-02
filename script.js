const searchInput = document.querySelector("#spotlight-search");
const resetButton = document.querySelector(".search-box button");
const cards = Array.from(document.querySelectorAll(".spotlight-card"));
const resultCount = document.querySelector(".result-count");

function normalize(value) {
  return value.trim().toLowerCase();
}

function updateSearch() {
  const keyword = normalize(searchInput.value);
  let visibleCount = 0;

  cards.forEach((card) => {
    const text = normalize(`${card.textContent} ${card.dataset.search || ""}`);
    const isVisible = keyword === "" || text.includes(keyword);
    card.classList.toggle("is-hidden", !isVisible);

    if (isVisible) {
      visibleCount += 1;
    }
  });

  if (keyword === "") {
    resultCount.textContent = "正在展示文哲全部高光。";
    return;
  }

  resultCount.textContent =
    visibleCount > 0
      ? `搜到 ${visibleCount} 条关于“${searchInput.value.trim()}”的文哲高光。`
      : `暂时没搜到“${searchInput.value.trim()}”，但文哲的优点肯定不止这些。`;
}

searchInput.addEventListener("input", updateSearch);
resetButton.addEventListener("click", () => {
  window.setTimeout(updateSearch, 0);
});
