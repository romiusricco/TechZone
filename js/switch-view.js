document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".page-content__toggle");
  const productList = document.querySelector(".product-list");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      // 1. Убираем активный класс у всех кнопок
      toggles.forEach((btn) =>
        btn.classList.remove("page-content__toggle--current"),
      );
      // 2. Добавляем активный класс нажатой кнопке
      toggle.classList.add("page-content__toggle--current");

      // 3. Переключаем вид списка
      const view = toggle.dataset.view;
      if (view === "grid") {
        productList.classList.add("product-list--grid");
      } else {
        productList.classList.remove("product-list--grid");
      }
    });
  });
});
