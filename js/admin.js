// Admin shared data & helpers
const adminBookings = JSON.parse(localStorage.getItem('bookings') || '[]');

const adminProducts = JSON.parse(localStorage.getItem('adminProducts') || 'null') || [
    { id:1, nama:'Daster Batik Kawung',      kategori:'motif',   harga:85000,  stok:42, best_seller:true,  deskripsi:'Daster batik motif kawung klasik dengan bahan katun adem.' },
    { id:2, nama:'Daster Polos Lavender',    kategori:'polos',   harga:65000,  stok:30, best_seller:true,  deskripsi:'Daster polos warna lavender lembut. Bahan rayon ringan.' },
    { id:3, nama:'Daster Premium Silk Touch',kategori:'premium', harga:145000, stok:15, best_seller:true,  deskripsi:'Daster premium dengan bahan silk touch yang lembut.' },
    { id:4, nama:'Daster Bunga Tropis',      kategori:'motif',   harga:78000,  stok:55, best_seller:true,  deskripsi:'Motif bunga tropis yang cerah. Bahan katun combed 30s.' },
    { id:5, nama:'Daster Polos Navy',        kategori:'polos',   harga:62000,  stok:40, best_seller:false, deskripsi:'Daster polos warna navy yang elegan.' },
    { id:6, nama:'Daster Batik Parang',      kategori:'motif',   harga:92000,  stok:28, best_seller:false, deskripsi:'Daster batik motif parang klasik. Bahan katun premium.' },
    { id:7, nama:'Daster Premium Bordir',    kategori:'premium', harga:165000, stok:10, best_seller:false, deskripsi:'Daster premium dengan detail bordir bunga yang cantik.' },
    { id:8, nama:'Daster Polos Mint',        kategori:'polos',   harga:60000,  stok:50, best_seller:false, deskripsi:'Daster polos warna mint yang segar. Bahan rayon lembut.' },
];

function saveProducts() { localStorage.setItem('adminProducts', JSON.stringify(adminProducts)); }

function formatRp(n) { return 'Rp ' + Number(n).toLocaleString('id-ID'); }

function badgeHTML(status) {
    const map = { pending:'badge-pending', approved:'badge-approved', rejected:'badge-rejected' };
    const lbl = { pending:'Menunggu', approved:'Disetujui', rejected:'Ditolak' };
    return `<span class="badge ${map[status]||'badge-pending'}">${lbl[status]||status}</span>`;
}

function updateBookingStatus(id, status) {
    const all = JSON.parse(localStorage.getItem('bookings') || '[]');
    const idx = all.findIndex(b => b.id == id);
    if (idx > -1) { all[idx].status = status; localStorage.setItem('bookings', JSON.stringify(all)); }
}

// Render admin sidebar nav active state
document.addEventListener('DOMContentLoaded', () => {
    const page = window.location.pathname.split('/').pop();
    document.querySelectorAll('.sidebar-nav a').forEach(a => {
        if (a.getAttribute('href') === page) a.classList.add('active');
    });
    // Mobile toggle
    const btn = document.getElementById('sidebarToggle');
    if (btn) {
        const check = () => btn.style.display = window.innerWidth <= 768 ? 'flex' : 'none';
        check(); window.addEventListener('resize', check);
    }
});

function toggleSidebar() {
    const s = document.getElementById('sidebar');
    const o = document.getElementById('sidebarOverlay');
    const open = s.classList.toggle('open');
    o.style.display = open ? 'block' : 'none';
}
