// Trang chủ - Thành viên 1
import { db } from "../js/firebase-config.js";
import { collection, query, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";
import { taoThe } from "./dung-chung.js";
import { duLieuMau } from "./du-lieu-mau.js";

let formTim = document.getElementById("form-tim");
let thongBao = document.getElementById("thong-bao");
let danhSach = document.getElementById("danh-sach");

// Tìm kiếm: chuyển sang trang kho tài liệu
formTim.addEventListener("submit", function (e) {
    e.preventDefault();
    let tuKhoa = document.getElementById("tu-khoa").value.trim();
    location.href = "tv1/links.html?q=" + encodeURIComponent(tuKhoa);
});

// Lấy 6 tài liệu mới nhất
async function taiTaiLieuMoi() {
    try {
        let q = query(collection(db, "links"), orderBy("createdAt", "desc"), limit(6));
        let ketQua = await getDocs(q);

        // mất mạng thì Firestore trả về rỗng lấy từ bộ nhớ tạm
        if (ketQua.empty && ketQua.metadata.fromCache) {
            throw new Error("Mất kết nối");
        }

        let html = "";
        ketQua.forEach(function (d) {
            html += taoThe(d.id, d.data(), "");
        });

        danhSach.innerHTML = html;
        thongBao.textContent = ketQua.empty ? "Chưa có tài liệu nào." : "";
    } catch (loi) {
        console.log(loi);
        thongBao.textContent = "Không tải được dữ liệu. Vui lòng kiểm tra mạng.";
    }
}

if (db.app.options.projectId === "DAN_PROJECT_ID") {
    // chưa có Firebase thì hiện dữ liệu mẫu
    danhSach.innerHTML = duLieuMau.map(function (link) {
        return taoThe(link.id, link, "");
    }).join("");
    thongBao.textContent = "";
} else {
    taiTaiLieuMoi();
}
