export function taoThe(id, link, goc, nutThem = "") {
    return `
    <div class="the-tai-lieu">
        <div class="mb-2">
            <span class="badge nen-chinh">${link.category}</span>
            <span class="badge bg-secondary">${link.resourceType}</span>
        </div>
        <h5>${link.title}</h5>
        <p class="small text-muted">${link.description || ""}</p>
        <div class="mt-auto">
            <a class="btn btn-chinh btn-sm" href="${link.url}" target="_blank">Mở link</a>
            <a class="btn btn-outline-secondary btn-sm" href="${goc}link-detail.html?id=${id}">Xem chi tiết</a>
            ${nutThem}
        </div>
    </div>`;
}
