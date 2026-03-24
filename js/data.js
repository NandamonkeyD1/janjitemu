// Data produk contoh – ganti sesuai data asli
const products = [
    { id: 1, nama: 'Daster Batik Kawung', kategori: 'motif', harga: 85000, stok: 42, best_seller: true, deskripsi: 'Daster batik motif kawung klasik dengan bahan katun adem. Cocok untuk aktivitas sehari-hari di rumah maupun santai.' },
    { id: 2, nama: 'Daster Polos Lavender', kategori: 'polos', harga: 65000, stok: 30, best_seller: true, deskripsi: 'Daster polos warna lavender lembut. Bahan rayon yang ringan dan nyaman dipakai sepanjang hari.' },
    { id: 3, nama: 'Daster Premium Silk Touch', kategori: 'premium', harga: 145000, stok: 15, best_seller: true, deskripsi: 'Daster premium dengan bahan silk touch yang lembut dan mewah. Tampil elegan di rumah.' },
    { id: 4, nama: 'Daster Bunga Tropis', kategori: 'motif', harga: 78000, stok: 55, best_seller: true, deskripsi: 'Motif bunga tropis yang cerah dan ceria. Bahan katun combed 30s yang nyaman.' },
    { id: 5, nama: 'Daster Polos Navy', kategori: 'polos', harga: 62000, stok: 40, best_seller: false, deskripsi: 'Daster polos warna navy yang elegan. Cocok untuk berbagai kesempatan.' },
    { id: 6, nama: 'Daster Batik Parang', kategori: 'motif', harga: 92000, stok: 28, best_seller: false, deskripsi: 'Daster batik motif parang klasik. Bahan katun premium yang adem dan nyaman.' },
    { id: 7, nama: 'Daster Premium Bordir', kategori: 'premium', harga: 165000, stok: 10, best_seller: false, deskripsi: 'Daster premium dengan detail bordir bunga yang cantik. Bahan satin yang mewah.' },
    { id: 8, nama: 'Daster Polos Mint', kategori: 'polos', harga: 60000, stok: 50, best_seller: false, deskripsi: 'Daster polos warna mint yang segar. Bahan rayon lembut dan adem.' },
    { id: 9, nama: 'Daster Batik Mega Mendung', kategori: 'motif', harga: 88000, stok: 35, best_seller: false, deskripsi: 'Daster batik motif mega mendung khas Cirebon. Bahan katun yang nyaman.' },
    { id: 10, nama: 'Daster Premium Lace', kategori: 'premium', harga: 155000, stok: 12, best_seller: false, deskripsi: 'Daster premium dengan aksen renda yang feminin. Bahan jersey yang stretch dan nyaman.' },
    { id: 11, nama: 'Daster Polos Peach', kategori: 'polos', harga: 63000, stok: 45, best_seller: false, deskripsi: 'Daster polos warna peach yang manis. Bahan rayon yang ringan.' },
    { id: 12, nama: 'Daster Batik Lereng', kategori: 'motif', harga: 82000, stok: 38, best_seller: false, deskripsi: 'Daster batik motif lereng yang modern. Bahan katun combed yang adem.' },
];

function formatRupiah(angka) {
    return 'Rp ' + angka.toLocaleString('id-ID');
}

function productCardHTML(p) {
    return `
    <a href="detail.html?id=${p.id}" class="product-card">
        <div class="product-card-img">
            <div class="placeholder"><i class="fas fa-tshirt"></i></div>
            ${p.best_seller ? '<span class="badge-bs"><i class="fas fa-star"></i> Best Seller</span>' : ''}
            <span class="badge-kat">${p.kategori}</span>
        </div>
        <div class="product-card-body">
            <div class="product-card-name">${p.nama}</div>
            <div class="product-card-price">${formatRupiah(p.harga)}</div>
            <div class="product-card-stok"><i class="fas fa-box"></i> Stok: ${p.stok}</div>
            <span class="btn-card-detail">Lihat Detail</span>
        </div>
    </a>`;
}
