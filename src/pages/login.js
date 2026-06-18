import { initShell } from "../components/shell.js";
import { applyTranslations, t } from "../utils/i18n.js";
import { signIn, getSession } from "../utils/session.js";

if (getSession().isLoggedIn) {
  window.location.replace("/index.html");
}

initShell({ activeNav: "store", showSearch: false });
applyTranslations();

const form = document.getElementById("login-form");
const errorBox = document.getElementById("login-error");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const submitBtn = form.querySelector("button[type=submit]");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.classList.remove("is-visible");

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    errorBox.textContent = t("login_error_empty");
    errorBox.classList.add("is-visible");
    return;
  }

  submitBtn.disabled = true;
  const result = await signIn(username, password);
  submitBtn.disabled = false;

  if (!result.ok) {
    errorBox.textContent = result.error === "invalid_credentials"
      ? t("login_error_invalid")
      : t("login_error_invalid");
    errorBox.classList.add("is-visible");
    return;
  }

  const redirect = new URLSearchParams(window.location.search).get("redirect") ?? "/index.html";
  window.location.replace(redirect);
});
