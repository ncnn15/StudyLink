// Navbar và Footer dùng chung cho 9 trang - TV1 quản lý
// goc: đường dẫn về thư mục gốc (trang ở ngoài là "", trang trong tv1, tv2, tv3 là "../")
let goc = document.body.dataset.goc || "";

document.getElementById("navbar").innerHTML = `
<nav class="navbar navbar-expand-md navbar-dark nen-chinh">
    <div class="container">
        <a class="navbar-brand" href="${goc}index.html">StudyLink Hub</a>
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
            <a id="nut-dang-nhap" class="btn btn-light btn-sm" href="${goc}tv3/login.html">Đăng nhập</a>
        </div>
    </div>
</nav>`;

document.getElementById("footer").innerHTML = `
<footer class="nen-chinh text-white text-center py-3 mt-4">
    <small>StudyLink Hub - Bài tập lớn môn Lập trình Web cơ bản</small>
</footer>`;
