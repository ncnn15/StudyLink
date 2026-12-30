const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggle");
const errorText = document.getElementById("error");

toggleBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "Ẩn";
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "Hiện";
  }
});
