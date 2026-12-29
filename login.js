import { auth } from "./firebase-config.js";
if (!email || !password) {
  $("error").textContent = "Vui lòng nhập đủ email và mật khẩu.";
  return;
}

if (!$("email").checkValidity()) {
  $("error").textContent = "Email không đúng định dạng.";
  return;
}

$("toggle").addEventListener("click", () => {
  const hidden = $("password").type === "password";
  $("password").type = hidden ? "text" : "password";
});
