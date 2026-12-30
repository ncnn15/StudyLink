import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { auth, db } from "../js/firebase-config.js";

const loadingState = document.getElementById("loadingState");
const errorState = document.getElementById("errorState");
const errorText = document.getElementById("errorText");
const profileContent = document.getElementById("profileContent");

const avatarEl = document.getElementById("avatar");
const displayNameEl = document.getElementById("displayName");
const displayEmailEl = document.getElementById("displayEmail");
const displayClassEl = document.getElementById("displayClass");
const displayJoinedEl = document.getElementById("displayJoined");

const statLinksEl = document.getElementById("statLinks");
const statFavoritesEl = document.getElementById("statFavorites");
const statCommentsEl = document.getElementById("statComments");

const form = document.getElementById("profile-form");
const emailInput = document.getElementById("email");
const fullNameInput = document.getElementById("fullName");
const classInput = document.getElementById("studentClass");
const majorInput = document.getElementById("major");
const formErrorEl = document.getElementById("formError");
const formSuccessEl = document.getElementById("formSuccess");
const saveBtn = document.getElementById("saveBtn");
const logoutBtn = document.getElementById("logoutBtn");

let currentUser = null;
let hasUserDoc = false;

function formatDate(value) {
  if (!value) {
    return "";
  }
  const date = typeof value.toDate === "function" ? value.toDate() : new Date(value);
  if (isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("vi-VN");
}

function showHeader(fullName, email, studentClass) {
  const cleanName = (fullName || "").trim();
  const cleanEmail = (email || "").trim();
  const cleanClass = (studentClass || "").trim();

  let firstChar = "U";
  if (cleanName !== "") {
    firstChar = cleanName.charAt(0).toUpperCase();
  } else if (cleanEmail !== "") {
    firstChar = cleanEmail.charAt(0).toUpperCase();
  }

  avatarEl.textContent = firstChar;
  displayNameEl.textContent = cleanName !== "" ? cleanName : "Sinh viên";
  displayEmailEl.textContent = cleanEmail;

  if (cleanClass !== "") {
    displayClassEl.textContent = cleanClass;
    displayClassEl.classList.remove("d-none");
  } else {
    displayClassEl.classList.add("d-none");
  }
}

logoutBtn.addEventListener("click", async function () {
  await signOut(auth);
  window.location.href = "../tv3/login.html";
});

async function loadStats(uid) {
  const qLinks = query(collection(db, "links"), where("userId", "==", uid));
  const linksSnap = await getDocs(qLinks);
  statLinksEl.textContent = linksSnap.size;

  const qFavorites = query(collection(db, "favorites"), where("userId", "==", uid));
  const favoritesSnap = await getDocs(qFavorites);
  statFavoritesEl.textContent = favoritesSnap.size;

  const qComments = query(collection(db, "comments"), where("userId", "==", uid));
  const commentsSnap = await getDocs(qComments);
  statCommentsEl.textContent = commentsSnap.size;
}

onAuthStateChanged(auth, async function (user) {
  if (!user) {
    window.location.href = "../tv3/login.html";
    return;
  }

  currentUser = user;
  hasUserDoc = false;

  try {
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    let fullName = "";
    let studentClass = "";
    let major = "";
    let joined = "";

    if (userSnap.exists()) {
      hasUserDoc = true;
      const data = userSnap.data();
      fullName = data.fullName || "";
      studentClass = data.studentClass || "";
      major = data.major || "";
      joined = formatDate(data.createdAt);
    }

    const email = user.email || "";
    emailInput.value = email;
    fullNameInput.value = fullName;
    classInput.value = studentClass;
    majorInput.value = major;

    showHeader(fullName, email, studentClass);

    if (joined !== "") {
      displayJoinedEl.textContent = "Ngày tham gia: " + joined;
      displayJoinedEl.classList.remove("d-none");
    } else {
      displayJoinedEl.classList.add("d-none");
    }

    loadingState.classList.add("d-none");
    profileContent.classList.remove("d-none");
  } catch (err) {
    loadingState.classList.add("d-none");
    errorText.textContent = "Không thể tải thông tin hồ sơ. Vui lòng thử lại sau.";
    errorState.classList.remove("d-none");
    return;
  }

  try {
    await loadStats(user.uid);
  } catch (err) {
    errorText.textContent = "Không thể tải đầy đủ số liệu thống kê.";
    errorState.classList.remove("d-none");
  }
});

form.addEventListener("submit", async function (e) {
  e.preventDefault();
  if (!currentUser) {
    return;
  }

  formErrorEl.textContent = "";
  formSuccessEl.textContent = "";

  const fullName = fullNameInput.value.trim();
  const studentClass = classInput.value.trim();
  const major = majorInput.value.trim();

  if (fullName === "") {
    formErrorEl.textContent = "Họ và tên không được để trống.";
    return;
  }

  saveBtn.disabled = true;
  saveBtn.textContent = "Đang lưu...";

  try {
    const userRef = doc(db, "users", currentUser.uid);

    if (hasUserDoc) {
      await updateDoc(userRef, {
        fullName: fullName,
        studentClass: studentClass,
        major: major
      });
    } else {
      await setDoc(userRef, {
        fullName: fullName,
        email: currentUser.email || "",
        studentClass: studentClass,
        major: major,
        createdAt: serverTimestamp()
      });
      hasUserDoc = true;
    }

    showHeader(fullName, currentUser.email || "", studentClass);
    formSuccessEl.textContent = "Cập nhật hồ sơ thành công.";
  } catch (err) {
    formErrorEl.textContent = "Lưu thất bại. Vui lòng kiểm tra kết nối và thử lại.";
  }

  saveBtn.disabled = false;
  saveBtn.textContent = "Lưu thay đổi";
});
