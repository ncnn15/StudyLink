import { auth, db } from "../js/firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { collection, query, where, getDocs, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { taoThe, thoatHTML } from "./dung-chung.js";
import { duLieuMau } from "./du-lieu-mau.js";

let oMon = document.getElementById("mon-hoc");
let soLuong = document.getElementById("so-luong");
let thongBao = document.getElementById("thong-bao");
let trong = document.getElementById("trong");
let danhSach = document.getElementById("danh-sach");

let daGhim = [];
let uid = "";

let chuaCoFirebase = db.app.options.projectId === "DAN_PROJECT_ID";

function hienThi() {
    let mon = oMon.value;
    let html = "";
    let dem = 0;

    for (let i = 0; i < daGhim.length; i++) {
        let item = daGhim[i];
        if (mon !== "" && item.category !== mon) continue;

        let nut = `<button type="button" class="btn btn-outline-danger btn-sm nut-bo-ghim" data-id="${thoatHTML(item.linkId)}">Bỏ ghim</button>`;
        html += taoThe(item.linkId, item, "../", nut);
        dem++;
    }
    danhSach.innerHTML = html;
    soLuong.textContent = daGhim.length;

    trong.classList.toggle("d-none", daGhim.length > 0);

    thongBao.textContent = "";
    if (daGhim.length > 0 && dem === 0) thongBao.textContent = "Không có tài liệu nào thuộc môn này.";

    let cacNut = document.querySelectorAll(".nut-bo-ghim");
    for (let i = 0; i < cacNut.length; i++) {
        cacNut[i].onclick = function () {
            boGhim(cacNut[i].dataset.id);
        };
    }
}

async function boGhim(linkId) {
    try {
        if (!chuaCoFirebase) await deleteDoc(doc(db, "favorites", uid + "_" + linkId));
        daGhim = daGhim.filter(item => item.linkId !== linkId);
        hienThi();
    } catch (loi) {
        alert("Bỏ ghim không thành công, bạn thử lại nhé.");
    }
}

async function taiDanhSach() {
    try {
        let q = query(collection(db, "favorites"), where("userId", "==", uid));
        let ketQua = await getDocs(q);

        if (ketQua.empty && ketQua.metadata.fromCache) {
            throw new Error("Mất kết nối");
        }

        daGhim = [];
        ketQua.forEach(function (d) {
            daGhim.push(d.data());
        });
        hienThi();
    } catch (loi) {
        console.log(loi);
        thongBao.textContent = "Không tải được dữ liệu. Vui lòng kiểm tra mạng.";
    }
}

oMon.addEventListener("change", hienThi);

if (chuaCoFirebase) {
    daGhim = [duLieuMau[0], duLieuMau[1]];
    hienThi();
} else {
    onAuthStateChanged(auth, function (user) {
        if (!user) {
            location.href = "../tv3/login/login.html";
            return;
        }
        uid = user.uid;
        taiDanhSach();
    });
}
