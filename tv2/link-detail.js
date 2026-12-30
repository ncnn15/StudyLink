import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { auth, db } from "../js/firebase-config.js";

const loadingState = document.getElementById("loadingState");
const notFoundState = document.getElementById("notFoundState");
const errorState = document.getElementById("errorState");
const errorText = document.getElementById("errorText");
const detailContent = document.getElementById("detailContent");

const categoryBadge = document.getElementById("categoryBadge");
const typeBadge = document.getElementById("typeBadge");
const linkTitle = document.getElementById("linkTitle");
const authorNameEl = document.getElementById("authorName");
const createdDateEl = document.getElementById("createdDate");
const linkDescription = document.getElementById("linkDescription");
const openLinkBtn = document.getElementById("openLinkBtn");
const pinBtn = document.getElementById("pinBtn");
const pinMessage = document.getElementById("pinMessage");

const commentCountEl = document.getElementById("commentCount");
const commentLoginNotice = document.getElementById("commentLoginNotice");
const commentForm = document.getElementById("comment-form");
const commentInput = document.getElementById("commentInput");
const commentError = document.getElementById("commentError");
const commentSubmitBtn = document.getElementById("commentSubmitBtn");
const noCommentText = document.getElementById("noCommentText");
const commentList = document.getElementById("commentList");

const params = new URLSearchParams(window.location.search);
const linkId = (params.get("id") || "").trim();

let currentUser = null;
let currentAuthorName = "";
let currentLink = null;
let isPinned = false;
let totalComments = 0;

function toDateObj(value) {
  if (!value) {
    return null;
  }
  const date = typeof value.toDate === "function" ? value.toDate() : new Date(value);
  if (isNaN(date.getTime())) {
    return null;
  }
  return date;
}

function isValidUrl(urlText) {
  try {
    const parsed = new URL(urlText);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch (err) {
    return false;
  }
}

function updatePinButton() {
  if (isPinned) {
    pinBtn.textContent = "Đã ghim";
    pinBtn.classList.remove("btn-outline-secondary");
    pinBtn.classList.add("btn-warning");
  } else {
    pinBtn.textContent = "Ghim";
    pinBtn.classList.remove("btn-warning");
    pinBtn.classList.add("btn-outline-secondary");
  }
}

function createCommentElement(comment) {
  const item = document.createElement("div");
  item.className = "border rounded p-3 bg-light";

  const header = document.createElement("div");
  header.className = "d-flex flex-wrap justify-content-between gap-2 mb-1";

  const author = document.createElement("strong");
  author.className = "small text-break";
  author.textContent = comment.authorName || "Thành viên";

  const time = document.createElement("span");
  time.className = "small text-secondary";
  const d = toDateObj(comment.createdAt);
  time.textContent = d ? d.toLocaleString("vi-VN") : "Vừa xong";

  header.appendChild(author);
  header.appendChild(time);

  const body = document.createElement("p");
  body.className = "mb-0 text-break text-pre";
  body.textContent = comment.content || "";

  item.appendChild(header);
  item.appendChild(body);
  return item;
}

async function loadDetailAndComments() {
  if (linkId === "") {
    loadingState.classList.add("d-none");
    notFoundState.classList.remove("d-none");
    return;
  }

  try {
    const linkSnap = await getDoc(doc(db, "links", linkId));
    if (!linkSnap.exists()) {
      loadingState.classList.add("d-none");
      notFoundState.classList.remove("d-none");
      return;
    }

    currentLink = linkSnap.data();
    document.title = (currentLink.title || "Chi tiết tài liệu") + " - StudyLink Hub";

    categoryBadge.textContent = currentLink.category || "Chưa phân loại";
    typeBadge.textContent = currentLink.resourceType || "Khác";
    linkTitle.textContent = currentLink.title || "Không có tiêu đề";
    authorNameEl.textContent = currentLink.authorName || "Ẩn danh";

    const createdDate = toDateObj(currentLink.createdAt);
    createdDateEl.textContent = createdDate ? createdDate.toLocaleDateString("vi-VN") : "Chưa rõ";
    linkDescription.textContent = currentLink.description || "Chưa có mô tả chi tiết.";

    if (isValidUrl(currentLink.url)) {
      openLinkBtn.href = currentLink.url;
    } else {
      openLinkBtn.removeAttribute("href");
      openLinkBtn.classList.add("disabled");
    }

    loadingState.classList.add("d-none");
    detailContent.classList.remove("d-none");

    const q = query(collection(db, "comments"), where("linkId", "==", linkId));
    const commentsSnap = await getDocs(q);

    const comments = [];
    for (const d of commentsSnap.docs) {
      comments.push(d.data());
    }
    comments.sort(function (a, b) {
      const da = toDateObj(a.createdAt);
      const dbTime = toDateObj(b.createdAt);
      return (dbTime ? dbTime.getTime() : 0) - (da ? da.getTime() : 0);
    });

    commentList.textContent = "";
    totalComments = comments.length;
    commentCountEl.textContent = totalComments;

    if (comments.length === 0) {
      noCommentText.classList.remove("d-none");
    } else {
      noCommentText.classList.add("d-none");
      for (const comment of comments) {
        commentList.appendChild(createCommentElement(comment));
      }
    }
  } catch (err) {
    loadingState.classList.add("d-none");
    errorText.textContent = "Không thể tải chi tiết tài liệu. Vui lòng thử lại sau.";
    errorState.classList.remove("d-none");
  }
}

onAuthStateChanged(auth, async function (user) {
  currentUser = user;

  if (!user) {
    commentLoginNotice.classList.remove("d-none");
    commentForm.classList.add("d-none");
    isPinned = false;
    updatePinButton();
    return;
  }

  commentLoginNotice.classList.add("d-none");
  commentForm.classList.remove("d-none");
  pinMessage.classList.add("d-none");

  currentAuthorName = user.email || "Thành viên";
  try {
    const userSnap = await getDoc(doc(db, "users", user.uid));
    if (userSnap.exists() && userSnap.data().fullName) {
      currentAuthorName = userSnap.data().fullName;
    }
  } catch (err) {
    currentAuthorName = user.email || "Thành viên";
  }

  if (linkId === "") {
    return;
  }

  try {
    const favSnap = await getDoc(doc(db, "favorites", user.uid + "_" + linkId));
    isPinned = favSnap.exists();
    updatePinButton();
  } catch (err) {
    pinMessage.textContent = "Không thể kiểm tra trạng thái ghim.";
    pinMessage.classList.remove("d-none");
  }
});

pinBtn.addEventListener("click", async function () {
  pinMessage.classList.add("d-none");

  if (!currentUser) {
    pinMessage.textContent = "Vui lòng đăng nhập để ghim tài liệu.";
    pinMessage.classList.remove("d-none");
    return;
  }
  if (!currentLink) {
    return;
  }

  pinBtn.disabled = true;
  const favRef = doc(db, "favorites", currentUser.uid + "_" + linkId);

  try {
    if (isPinned) {
      await deleteDoc(favRef);
      isPinned = false;
    } else {
      await setDoc(favRef, {
        userId: currentUser.uid,
        linkId: linkId,
        title: currentLink.title || "",
        url: currentLink.url || "",
        category: currentLink.category || "",
        resourceType: currentLink.resourceType || "",
        savedAt: serverTimestamp()
      });
      isPinned = true;
    }
    updatePinButton();
  } catch (err) {
    pinMessage.textContent = "Không thể cập nhật trạng thái ghim. Vui lòng thử lại.";
    pinMessage.classList.remove("d-none");
  }

  pinBtn.disabled = false;
});

commentForm.addEventListener("submit", async function (e) {
  e.preventDefault();
  commentError.textContent = "";

  if (!currentUser) {
    commentError.textContent = "Vui lòng đăng nhập để gửi bình luận.";
    return;
  }

  const content = commentInput.value.trim();
  if (content === "") {
    commentError.textContent = "Nội dung bình luận không được để trống.";
    return;
  }

  commentSubmitBtn.disabled = true;
  commentSubmitBtn.textContent = "Đang gửi...";

  try {
    const authorName = currentAuthorName || currentUser.email || "Thành viên";

    await addDoc(collection(db, "comments"), {
      linkId: linkId,
      userId: currentUser.uid,
      authorName: authorName,
      content: content,
      createdAt: serverTimestamp()
    });

    noCommentText.classList.add("d-none");
    const newItem = createCommentElement({
      authorName: authorName,
      content: content,
      createdAt: new Date()
    });
    commentList.prepend(newItem);

    totalComments = totalComments + 1;
    commentCountEl.textContent = totalComments;
    commentInput.value = "";
  } catch (err) {
    commentError.textContent = "Gửi bình luận thất bại. Vui lòng thử lại.";
  }

  commentSubmitBtn.disabled = false;
  commentSubmitBtn.textContent = "Gửi bình luận";
});

loadDetailAndComments();
