import { auth, db } from "../../../js/firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
const form = document.getElementById("login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("toggle");
const errorText = document.getElementById("error");

toggleBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeIcon.src = "pic/mat dong.jpg";
  } else {
    passwordInput.type = "password";
    eyeIcon.src =
      "pic/pngtree-eyes-icon-for-your-project-png-image_1520170.jpg";
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorText.textContent = "";
  try {
    await signInWithEmailAndPassword(
      auth,
      emailInput.value.trim(),
      passwordInput.value,
    );
    location.href = "../my-link/my-link.html";
  } catch (err) {
    console.log(err);
    errorText.textContent = "Đăng nhập thất bại. Kiểm tra email và mật khẩu.";
  }
});
