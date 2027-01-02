export function thoatHTML(chu) {
    return String(chu || "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

export function taoThe(id, link, goc, nutThem = "") {
    let url = /^https?:\/\//i.test(link.url) ? link.url : "#";

    return `
    <div class="the-tai-lieu">
        <div class="mb-2">
            <span class="badge nen-chinh">${thoatHTML(link.category)}</span>
            <span class="badge bg-secondary">${thoatHTML(link.resourceType)}</span>
        </div>
        <h5>${thoatHTML(link.title)}</h5>
        <p class="small text-muted">${thoatHTML(link.description)}</p>
        <div class="mt-auto">
            <a class="btn btn-chinh btn-sm" href="${thoatHTML(url)}" target="_blank" rel="noopener noreferrer">Mở link</a>
            <a class="btn btn-outline-secondary btn-sm" href="${goc}tv2/link-detail.html?id=${encodeURIComponent(id)}">Xem chi tiết</a>
            ${nutThem}
        </div>
    </div>`;
}
