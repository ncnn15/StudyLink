import { db } from "../js/firebase-config.js";
import { collection, query, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";
import { taoThe } from "./dung-chung.js";
import { duLieuMau } from "./du-lieu-mau.js";

let formTim = document.getElementById("form-tim");
let thongBao = document.getElementById("thong-bao");
let danhSach = document.getElementById("danh-sach");

let chuaCoFirebase = db.app.options.projectId === "DAN_PROJECT_ID";

formTim.addEventListener("submit", function (e) {
    e.preventDefault();
    let tuKhoa = document.getElementById("tu-khoa").value.trim();
    location.href = "tv1/links.html?q=" + encodeURIComponent(tuKhoa);
});

async function taiTaiLieuMoi() {
    try {
        let q = query(collection(db, "links"), orderBy("createdAt", "desc"), limit(6));
        let ketQua = await getDocs(q);

        if (ketQua.empty && ketQua.metadata.fromCache) {
            throw new Error("Mất kết nối");
        }

        let html = "";
        ketQua.forEach(function (d) {
            html += taoThe(d.id, d.data(), "");
        });

        danhSach.innerHTML = html;
        if (ketQua.empty) {
            thongBao.textContent = "Chưa có tài liệu nào.";
        } else {
            thongBao.textContent = "";
        }
    } catch (loi) {
        console.log(loi);
        thongBao.textContent = "Không tải được dữ liệu. Vui lòng kiểm tra mạng.";
    }
}

function hienDuLieuMau() {
    let html = "";
    for (let i = 0; i < duLieuMau.length; i++) {
        html += taoThe(duLieuMau[i].id, duLieuMau[i], "");
    }
    danhSach.innerHTML = html;
    thongBao.textContent = "";
}

if (chuaCoFirebase) {
    hienDuLieuMau();
} else {
    taiTaiLieuMoi();
}
