import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  doc,
  serverTimestamp,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { auth, db } from "./firebase-config.js";

const form = document.getElementById("register-form");
const errorEl = document.getElementById("error");
const submitBtn = document.getElementById("submit");
const navGuest = document.getElementById("nav-guest");
const navUser = document.getElementById("nav-user");
const navLogout = document.getElementById("nav-logout");

onAuthStateChanged(auth, function (user) {
  if (user) {
    navGuest.classList.add("d-none");
    navUser.classList.remove("d-none");
  } else {
    navGuest.classList.remove("d-none");
    navUser.classList.add("d-none");
  }
});

navLogout.addEventListener("click", async function () {
  await signOut(auth);
  window.location.href = "login.html";
});

function getErrorMessage(code) {
  if (code === "auth/email-already-in-use") {
    return "Email này đã được đăng ký.";
  }
  if (code === "auth/invalid-email") {
    return "Email không đúng định dạng.";
  }
  if (code === "auth/weak-password") {
    return "Mật khẩu phải có ít nhất 6 ký tự.";
  }
  if (code === "auth/network-request-failed") {
    return "Lỗi kết nối mạng. Vui lòng thử lại.";
  }
  return "Đăng ký không thành công. Vui lòng thử lại.";
}

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  errorEl.textContent = "";

  const fullName = document.getElementById("fullName").value.trim();
  const studentClass = document.getElementById("studentClass").value.trim();
  const major = document.getElementById("major").value.trim();
  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (fullName === "") {
    errorEl.textContent = "Vui lòng nhập họ và tên.";
    return;
  }
  if (email === "" || !emailInput.checkValidity() || !email.includes(".")) {
    errorEl.textContent = "Email không đúng định dạng.";
    return;
  }
  if (password.length < 6) {
    errorEl.textContent = "Mật khẩu phải có ít nhất 6 ký tự.";
    return;
  }
  if (password !== confirmPassword) {
    errorEl.textContent = "Mật khẩu nhập lại không khớp.";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Đang xử lý...";

  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    await setDoc(doc(db, "users", user.uid), {
      fullName: fullName,
      email: email,
      studentClass: studentClass,
      major: major,
      createdAt: serverTimestamp()
    });

    window.location.href = "index.html";
  } catch (err) {
    errorEl.textContent = getErrorMessage(err.code);
    submitBtn.disabled = false;
    submitBtn.textContent = "Đăng ký";
  }
});
