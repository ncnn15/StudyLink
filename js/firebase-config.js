// File cấu hình Firebase dùng chung - TV3 quản lý
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

// TV3: tạo project trên Firebase Console rồi dán cấu hình của nhóm vào đây
const firebaseConfig = {
    apiKey: "DAN_API_KEY",
    authDomain: "DAN_AUTH_DOMAIN",
    projectId: "DAN_PROJECT_ID",
    appId: "DAN_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// TV3: dùng onAuthStateChanged để đổi nút #nut-dang-nhap thành Đăng nhập / Đăng xuất
