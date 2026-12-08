document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".page-content__toggle");
  const productList = document.querySelector(".product-list");
  const cards = document.querySelectorAll(".product-card");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      // 1. Убираем активный класс у всех кнопок
      toggles.forEach((btn) =>
        btn.classList.remove("page-content__toggle--current"),
      );
      // 2. Добавляем активный класс нажатой кнопке
      toggle.classList.add("page-content__toggle--current");

      // 3. Переключаем вид списка И карточек
      const isGrid = toggle.dataset.view === "grid";
      productList.classList.toggle("product-list--grid", isGrid);
      cards.forEach((card) =>
        card.classList.toggle("product-card--vertical", isGrid),
      );
    });
  });
});
