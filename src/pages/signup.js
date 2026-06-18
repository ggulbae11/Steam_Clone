import { initShell } from "../components/shell.js";
import { applyTranslations, t } from "../utils/i18n.js";
import { signUp, getSession } from "../utils/session.js";

if (getSession().isLoggedIn) {
  window.location.replace("/index.html");
}

initShell({ activeNav: "store", showSearch: false });
applyTranslations();

const form = document.getElementById("signup-form");
const errorBox = document.getElementById("signup-error");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const passwordConfirmInput = document.getElementById("password-confirm");
const submitBtn = form.querySelector("button[type=submit]");

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.add("is-visible");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorBox.classList.remove("is-visible");

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const passwordConfirm = passwordConfirmInput.value;

  if (!username || !password) { showError(t("signup_error_empty")); return; }
  if (username.length < 3) { showError(t("signup_error_username_short")); return; }
  if (password.length < 6) { showError(t("signup_error_password_short")); return; }
  if (password !== passwordConfirm) { showError(t("signup_error_password_mismatch")); return; }

  submitBtn.disabled = true;
  const result = await signUp(username, password, email);
  submitBtn.disabled = false;

  if (!result.ok) {
    showError(result.error === "username_taken" ? t("signup_error_taken") : t("signup_error_generic"));
    return;
  }

  window.location.replace("/index.html");
});
