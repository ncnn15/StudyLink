import { auth, db } from "../../js/firebase-config.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const $ = (id) => document.getElementById(id);
let total = 0;

function show(state) {
  for (const id of ["loading", "error", "empty", "list"]) {
    $(id).classList.toggle("d-none", id !== state);
  }
}

function setTotal(n) {
  total = n;
  $("total").textContent = n;
}

function formatDate(timestamp) {
  if (!timestamp || !timestamp.toDate) return "-";
  return timestamp.toDate().toLocaleDateString("vi-VN");
}

function makeCell(label, text) {
  const td = document.createElement("td");
  td.dataset.label = label;
  td.textContent = text || "-";
  return td;
}

function makeRow(id, data) {
  const tr = document.createElement("tr");
  tr.dataset.id = id;

  const titleCell = document.createElement("td");
  titleCell.dataset.label = "Tiêu đề";
  if (/^https?:\/\//i.test(data.url || "")) {
    const a = document.createElement("a");
    a.href = data.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = data.title || "(Không có tiêu đề)";
    titleCell.appendChild(a);
  } else {
    titleCell.textContent = data.title || "(Không có tiêu đề)";
  }
  tr.appendChild(titleCell);

  tr.appendChild(makeCell("Môn học", data.category));
  tr.appendChild(makeCell("Loại", data.resourceType));
  tr.appendChild(makeCell("Ngày đăng", formatDate(data.createdAt)));

  const actions = document.createElement("td");
  actions.className = "actions text-end";

  const editLink = document.createElement("a");
  editLink.href = "../link-form/linkform.html?id=" + encodeURIComponent(id);
  editLink.className = "btn btn-sm btn-outline-primary me-2";
  editLink.textContent = "Sửa";

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "btn btn-sm btn-outline-danger";
  delBtn.textContent = "Xóa";
  delBtn.addEventListener("click", () =>
    deleteLink(id, data.title, tr, delBtn),
  );

  actions.append(editLink, delBtn);
  tr.appendChild(actions);
  return tr;
}

async function deleteLink(id, title, row, btn) {
  if (!confirm(`Bạn chắc chắn muốn xóa "${title || "tài liệu này"}"?`)) return;

  btn.disabled = true;
  btn.textContent = "Đang xóa...";
  try {
    await deleteDoc(doc(db, "links", id));
    row.remove();
    setTotal(total - 1);
    if (total === 0) show("empty");
  } catch (err) {
    console.log(err);
    alert("Không xóa được. Vui lòng thử lại.");
    btn.disabled = false;
    btn.textContent = "Xóa";
  }
}

async function loadLinks(user) {
  show("loading");
  try {
    const q = query(collection(db, "links"), where("userId", "==", user.uid));
    const snapshot = await getDocs(q);

    const items = snapshot.docs.map((d) => ({ id: d.id, data: d.data() }));
    items.sort(
      (a, b) =>
        (b.data.createdAt?.toMillis?.() || 0) -
        (a.data.createdAt?.toMillis?.() || 0),
    );

    $("tbody").innerHTML = "";
    items.forEach((item) =>
      $("tbody").appendChild(makeRow(item.id, item.data)),
    );
    setTotal(items.length);
    show(items.length === 0 ? "empty" : "list");
  } catch (err) {
    console.log(err);
    $("error-text").textContent =
      err.code === "permission-denied"
        ? "Chưa có quyền đọc dữ liệu (kiểm tra Firestore Rules)."
        : "Không tải được dữ liệu. Hãy kiểm tra kết nối mạng.";
    show("error");
  }
}

onAuthStateChanged(auth, (user) => {
  if (!user) {
    location.replace("../login/login.html");
    return;
  }
  $("retry").onclick = () => loadLinks(user);
  loadLinks(user);
});

$("logout").addEventListener("click", async () => {
  await signOut(auth);
  location.href = "../login/login.html";
});
