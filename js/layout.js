// Navbar và Footer dùng chung cho 9 trang - TV1 quản lý
// goc: đường dẫn về thư mục gốc (trang ở ngoài là "", trang trong tv1, tv2, tv3 là "../")
let goc = document.body.dataset.goc || "";

document.getElementById("navbar").innerHTML = `
<nav class="navbar navbar-expand-lg navbar-light bg-white border-bottom">
    <div class="container">
        <a class="navbar-brand" href="${goc}index.html">
            <img class="logo" src="https://cms.tlu.edu.vn/wp-content/uploads/2026/10/Logo-Truong-1.webp" alt="Đại học Thủy Lợi">
            <span class="ms-2 fs-6 fw-bold">StudyLink Hub</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="menu">
            <ul class="navbar-nav me-auto">
                <li class="nav-item"><a class="nav-link" href="${goc}index.html">Trang chủ</a></li>
                <li class="nav-item"><a class="nav-link" href="${goc}tv1/links.html">Kho tài liệu</a></li>
                <li class="nav-item"><a class="nav-link" href="${goc}tv1/favorites.html">Đã ghim</a></li>
                <li class="nav-item"><a class="nav-link" href="${goc}tv3/my-links.html">Tài liệu của tôi</a></li>
                <li class="nav-item"><a class="nav-link" href="${goc}tv2/profile.html">Hồ sơ</a></li>
            </ul>
            <a id="nut-dang-nhap" class="btn btn-chinh btn-sm" href="${goc}tv3/login.html">Đăng nhập</a>
        </div>
    </div>
</nav>`;

document.getElementById("footer").innerHTML = `
<footer class="nen-chinh text-white text-center py-3 mt-4">
    <small>StudyLink Hub - Bài tập lớn Lập trình Web cơ bản - Đại học Thủy Lợi</small>
</footer>`;

// Nhắc khi mở file trực tiếp (không qua Live Server thì JavaScript module không chạy)
if (location.protocol === "file:") {
    document.getElementById("navbar").innerHTML +=
        '<div class="alert alert-warning text-center rounded-0">Hãy mở trang bằng Live Server để thấy dữ liệu.</div>';
}
