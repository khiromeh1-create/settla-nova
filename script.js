const langBtn = document.getElementById("langBtn");
let currentLang = "ar";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar][data-fr]").forEach((element) => {
    element.textContent = element.dataset[lang];
  });
  langBtn.textContent = lang === "ar" ? "Français" : "العربية";
}

langBtn.addEventListener("click", () => {
  setLanguage(currentLang === "ar" ? "fr" : "ar");
});
