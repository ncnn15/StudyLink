import { auth, db } from "../../js/firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  collection,
  query,
  where,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

console.log("1. JS đã chạy");

onAuthStateChanged(auth, async (user) => {
  console.log("2. User:", user ? user.uid : "chưa đăng nhập");
  if (!user) return;

  try {
    const q = query(collection(db, "links"), where("userId", "==", user.uid));
    const snap = await getDocs(q);
    console.log("3. Kết nối OK, số tài liệu:", snap.size);
  } catch (err) {
    console.error("3. Lỗi:", err.code, err.message);
  }
});

const $ = (id) => document.getElementById(id);
const FIELDS = ["title", "url", "category", "resourceType"];

const linkId = new URLSearchParams(location.search).get("id");
const isEdit = Boolean(linkId);

let currentUser = null;
let started = false;
let saving = false;

const heading = isEdit ? "Chỉnh sửa tài liệu" : "Chia sẻ tài liệu mới";
$("page-title").textContent = heading;
document.title = heading + " - StudyLink Hub";
$("submit").textContent = isEdit ? "Lưu thay đổi" : "Chia sẻ tài liệu";

function showView(name) {
  $("loading").classList.toggle("d-none", name !== "loading");
  $("message").classList.toggle("d-none", name !== "message");
  $("form-card").classList.toggle("d-none", name !== "form-card");
}

function showMessage(text) {
  $("message-text").textContent = text;
  showView("message");
}

function friendlyError(err) {
  if (err.code === "permission-denied") {
    return "Bạn không có quyền thực hiện thao tác này (kiểm tra Firestore Rules).";
  }
  return "Có lỗi xảy ra. Hãy kiểm tra kết nối mạng và thử lại.";
}

function validate() {
  const errors = {};

  if ($("title").value.trim().length < 5) {
    errors.title = "Tiêu đề phải có ít nhất 5 ký tự.";
  }

  const urlText = $("url").value.trim();
  if (!urlText) {
    errors.url = "Vui lòng nhập đường dẫn.";
  } else {
    try {
      const u = new URL(urlText);
      const okProtocol = u.protocol === "http:" || u.protocol === "https:";
      if (!okProtocol || !/^https?:\/\//i.test(urlText)) {
        errors.url = "Đường dẫn phải bắt đầu bằng http:// hoặc https://";
      }
    } catch (err) {
      errors.url = "Đường dẫn không hợp lệ. VD: https://example.com";
    }
  }

  if (!$("category").value) errors.category = "Vui lòng chọn môn học.";
  if (!$("resourceType").value)
    errors.resourceType = "Vui lòng chọn loại tài liệu.";

  return errors;
}

function applyErrors(errors) {
  for (const f of FIELDS) {
    $(f).classList.toggle("is-invalid", Boolean(errors[f]));
    $(f + "-feedback").textContent = errors[f] || "";
  }
}

for (const f of FIELDS) {
  const clear = () => $(f).classList.remove("is-invalid");
  $(f).addEventListener("input", clear);
  $(f).addEventListener("change", clear);
}

function setBanner(id, text) {
  $(id).textContent = text;
  $(id).classList.toggle("d-none", !text);
}

async function getAuthorName(user) {
  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists() && snap.data().fullName) return snap.data().fullName;
  } catch (err) {
    console.log(err);
  }
  return user.displayName || (user.email || "Ẩn danh").split("@")[0];
}

async function loadForEdit(user) {
  showView("loading");
  try {
    const snap = await getDoc(doc(db, "links", linkId));
    if (!snap.exists()) {
      showMessage("Không tìm thấy tài liệu. Có thể tài liệu đã bị xóa.");
      return;
    }
    const data = snap.data();
    if (data.userId !== user.uid) {
      showMessage("Bạn không có quyền sửa tài liệu này.");
      return;
    }
    $("title").value = data.title || "";
    $("url").value = data.url || "";
    $("category").value = data.category || "";
    $("resourceType").value = data.resourceType || "";
    $("description").value = data.description || "";
    showView("form-card");
  } catch (err) {
    console.log(err);
    showMessage(friendlyError(err));
  }
}

$("link-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (saving || !currentUser) return;

  setBanner("form-error", "");
  const errors = validate();
  applyErrors(errors);
  const firstError = FIELDS.find((f) => errors[f]);
  if (firstError) {
    $(firstError).focus();
    return;
  }

  const payload = {
    title: $("title").value.trim(),
    url: $("url").value.trim(),
    category: $("category").value,
    resourceType: $("resourceType").value,
    description: $("description").value.trim(),
  };

  saving = true;
  $("submit").disabled = true;
  $("submit").textContent = "Đang lưu...";

  try {
    if (isEdit) {
      await updateDoc(doc(db, "links", linkId), payload);
    } else {
      await addDoc(collection(db, "links"), {
        ...payload,
        userId: currentUser.uid,
        authorName: await getAuthorName(currentUser),
        createdAt: serverTimestamp(),
      });
    }
    setBanner("form-success", "Đã lưu thành công! Đang chuyển về danh sách...");
    setTimeout(() => (location.href = "../my-link/my-link.html"), 1000);
  } catch (err) {
    console.log(err);
    setBanner("form-error", friendlyError(err));
    saving = false;
    $("submit").disabled = false;
    $("submit").textContent = isEdit ? "Lưu thay đổi" : "Chia sẻ tài liệu";
  }
});

// onAuthStateChanged(auth, (user) => {
//   if (!user) {
//     location.replace("../login/login.html");
//     return;
//   }
//   if (started) return;
//   started = true;
//   currentUser = user;

//   if (isEdit) loadForEdit(user);
//   else showView("form-card");
// });
