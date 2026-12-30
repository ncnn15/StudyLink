// Tài liệu đã ghim - Thành viên 1
import { auth, db } from "../js/firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";
import { collection, query, where, getDocs, doc, deleteDoc } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";
import { taoThe } from "./dung-chung.js";
import { duLieuMau } from "./du-lieu-mau.js";

let oMon = document.getElementById("mon-hoc");
let soLuong = document.getElementById("so-luong");
let thongBao = document.getElementById("thong-bao");
let trong = document.getElementById("trong");
let danhSach = document.getElementById("danh-sach");

let daGhim = []; // danh sách đã ghim của người đang đăng nhập
let uid = "";
let dungMau = db.app.options.projectId === "DAN_PROJECT_ID";

function hienThi() {
    let mon = oMon.value;
    let ketQua = daGhim.filter(function (item) {
        return mon === "" || item.category === mon;
    });

    let html = "";
    ketQua.forEach(function (item) {
        let nut = `<button type="button" class="btn btn-outline-danger btn-sm nut-bo-ghim" data-id="${item.linkId}">Bỏ ghim</button>`;
        html += taoThe(item.linkId, item, "../", nut);
    });
    danhSach.innerHTML = html;

    soLuong.textContent = daGhim.length;
    trong.classList.toggle("d-none", daGhim.length > 0);

    if (daGhim.length > 0 && ketQua.length === 0) {
        thongBao.textContent = "Không có tài liệu nào thuộc môn này.";
    } else {
        thongBao.textContent = "";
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

// Bấm nút Bỏ ghim
danhSach.addEventListener("click", async function (e) {
    if (!e.target.classList.contains("nut-bo-ghim")) return;

    let nut = e.target;
    let linkId = nut.dataset.id;
    nut.disabled = true;

    try {
        if (!dungMau) {
            await deleteDoc(doc(db, "favorites", uid + "_" + linkId));
        }
        daGhim = daGhim.filter(function (item) {
            return item.linkId !== linkId;
        });
        hienThi(); // vẽ lại thẻ và số lượng, không cần tải lại trang
    } catch (loi) {
        console.log(loi);
        alert("Bỏ ghim không thành công, bạn thử lại nhé.");
        nut.disabled = false;
    }
});

oMon.addEventListener("change", hienThi);

if (dungMau) {
    // chưa có Firebase thì cho xem thử 2 tài liệu mẫu
    daGhim = duLieuMau.slice(0, 2);
    hienThi();
} else {
    // Chưa đăng nhập thì chuyển sang trang đăng nhập
    onAuthStateChanged(auth, function (user) {
        if (!user) {
            location.href = "../tv3/login.html";
            return;
        }
        uid = user.uid;
        taiDanhSach();
    });
}
