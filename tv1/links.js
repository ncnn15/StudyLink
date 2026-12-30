// Kho tài liệu - Thành viên 1
import { db } from "../js/firebase-config.js";
import { collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";
import { taoThe } from "./dung-chung.js";
import { duLieuMau } from "./du-lieu-mau.js";

let oTuKhoa = document.getElementById("tu-khoa");
let oMon = document.getElementById("mon-hoc");
let oLoai = document.getElementById("loai");
let dangTai = document.getElementById("dang-tai");
let trong = document.getElementById("trong");
let hopLoi = document.getElementById("loi");
let danhSach = document.getElementById("danh-sach");

let tatCa = []; // toàn bộ tài liệu lấy từ Firestore
let daTaiXong = false;

// Lọc theo cả 3 điều kiện rồi hiển thị
function locVaHienThi() {
    if (!daTaiXong) return;

    let tuKhoa = oTuKhoa.value.trim().toLowerCase();
    let mon = oMon.value;
    let loai = oLoai.value;

    let ketQua = tatCa.filter(function (link) {
        let tieuDe = (link.title || "").toLowerCase();
        let moTa = (link.description || "").toLowerCase();

        let dungTuKhoa = tieuDe.includes(tuKhoa) || moTa.includes(tuKhoa);
        let dungMon = mon === "" || link.category === mon;
        let dungLoai = loai === "" || link.resourceType === loai;

        return dungTuKhoa && dungMon && dungLoai;
    });

    let html = "";
    ketQua.forEach(function (link) {
        html += taoThe(link.id, link, "../");
    });
    danhSach.innerHTML = html;

    trong.classList.toggle("d-none", ketQua.length > 0);
}

async function taiDuLieu() {
    try {
        let q = query(collection(db, "links"), orderBy("createdAt", "desc"));
        let ketQua = await getDocs(q);

        if (ketQua.empty && ketQua.metadata.fromCache) {
            throw new Error("Mất kết nối");
        }

        ketQua.forEach(function (d) {
            tatCa.push({ id: d.id, ...d.data() });
        });
        daTaiXong = true;
        locVaHienThi();
    } catch (loi) {
        console.log(loi);
        hopLoi.classList.remove("d-none");
    }
    dangTai.classList.add("d-none");
}

oTuKhoa.addEventListener("input", locVaHienThi);
oMon.addEventListener("change", locVaHienThi);
oLoai.addEventListener("change", locVaHienThi);

document.getElementById("nut-xoa-loc").addEventListener("click", function () {
    oTuKhoa.value = "";
    oMon.value = "";
    oLoai.value = "";
    locVaHienThi();
});

// Đọc ?q= và ?category= khi chuyển từ trang chủ sang
let thamSo = new URLSearchParams(location.search);
oTuKhoa.value = thamSo.get("q") || "";
oMon.value = thamSo.get("category") || "";

if (db.app.options.projectId === "DAN_PROJECT_ID") {
    // chưa có Firebase thì hiện dữ liệu mẫu
    tatCa = duLieuMau;
    daTaiXong = true;
    dangTai.classList.add("d-none");
    locVaHienThi();
} else {
    taiDuLieu();
}
