// Hàm dùng chung cho 3 trang của Thành viên 1

// Đổi ký tự đặc biệt để người dùng không chèn được mã HTML vào trang
export function anToan(chu) {
    return String(chu || "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

// Tạo một thẻ tài liệu
// goc: đường dẫn về thư mục gốc, nutThem: nút thêm (dùng cho trang đã ghim)
export function taoThe(id, link, goc, nutThem = "") {
    // chỉ cho mở link http hoặc https
    let url = String(link.url || "").startsWith("http") ? link.url : "#";

    return `
    <div class="the-tai-lieu">
        <div class="mb-2">
            <span class="badge nen-chinh">${anToan(link.category)}</span>
            <span class="badge bg-secondary">${anToan(link.resourceType)}</span>
        </div>
        <h5>${anToan(link.title)}</h5>
        <p class="small text-muted">${anToan(link.description)}</p>
        <div class="mt-auto">
            <a class="btn btn-chinh btn-sm" href="${anToan(url)}" target="_blank" rel="noopener noreferrer">Mở link</a>
            <a class="btn btn-outline-secondary btn-sm" href="${goc}tv2/link-detail.html?id=${id}">Xem chi tiết</a>
            ${nutThem}
        </div>
    </div>`;
}
