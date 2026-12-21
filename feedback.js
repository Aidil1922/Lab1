const form = document.querySelector("#feedback");
const status = document.querySelector("#status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  try {
    const reviews = JSON.parse(localStorage.getItem("gorlovka-reviews") || "[]");
    reviews.push({ ...data, date: new Date().toISOString() });
    localStorage.setItem("gorlovka-reviews", JSON.stringify(reviews));
    status.textContent = "Спасибо! Ваш отзыв сохранён на этом устройстве.";
    form.reset();
  } catch {
    status.textContent = "Не удалось сохранить отзыв. Проверьте настройки браузера.";
  }
});
