import { auth } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

const nut = document.getElementById("nut-dang-nhap");
const duongDanDangNhap = nut.getAttribute("href");
let daDangNhap = false;

onAuthStateChanged(auth, function (user) {
    daDangNhap = Boolean(user);
    nut.textContent = daDangNhap ? "Đăng xuất" : "Đăng nhập";
    nut.setAttribute("href", daDangNhap ? "#" : duongDanDangNhap);
});

nut.addEventListener("click", async function (e) {
    if (!daDangNhap) return;
    e.preventDefault();
    await signOut(auth);
});
