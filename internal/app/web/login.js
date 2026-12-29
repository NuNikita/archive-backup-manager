const password = document.getElementById("password");
const passwordToggle = document.getElementById("password-toggle");

passwordToggle.hidden = false;
passwordToggle.addEventListener("click", () => {
  const visible = password.type === "password";
  password.type = visible ? "text" : "password";
  passwordToggle.textContent = visible ? "Скрыть" : "Показать";
  passwordToggle.setAttribute("aria-pressed", String(visible));
  passwordToggle.setAttribute("aria-label", visible ? "Скрыть пароль" : "Показать пароль");
});
