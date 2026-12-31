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

let tatCa = [];
let daTaiXong = false;

let chuaCoFirebase = db.app.options.projectId === "DAN_PROJECT_ID";

function locVaHienThi() {
    if (!daTaiXong) return;

    let tuKhoa = oTuKhoa.value.trim().toLowerCase();
    let mon = oMon.value;
    let loai = oLoai.value;

    let html = "";
    let dem = 0;

    for (let i = 0; i < tatCa.length; i++) {
        let link = tatCa[i];
        let tieuDe = (link.title || "").toLowerCase();
        let moTa = (link.description || "").toLowerCase();

        if (!tieuDe.includes(tuKhoa) && !moTa.includes(tuKhoa)) continue;
        if (mon !== "" && link.category !== mon) continue;
        if (loai !== "" && link.resourceType !== loai) continue;

        html += taoThe(link.id, link, "../");
        dem++;
    }
    danhSach.innerHTML = html;

    if (dem === 0) {
        trong.classList.remove("d-none");
    } else {
        trong.classList.add("d-none");
    }
}

async function taiDuLieu() {
    try {
        let q = query(collection(db, "links"), orderBy("createdAt", "desc"));
        let ketQua = await getDocs(q);

        if (ketQua.empty && ketQua.metadata.fromCache) {
            throw new Error("Mất kết nối");
        }

        ketQua.forEach(function (d) {
            let link = d.data();
            link.id = d.id;
            tatCa.push(link);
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

let thamSo = new URLSearchParams(location.search);
oTuKhoa.value = thamSo.get("q") || "";
oMon.value = thamSo.get("category") || "";

if (chuaCoFirebase) {
    tatCa = duLieuMau;
    daTaiXong = true;
    dangTai.classList.add("d-none");
    locVaHienThi();
} else {
    taiDuLieu();
}
