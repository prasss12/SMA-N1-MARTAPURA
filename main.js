const rulesData = [
    { icon: "⏰", title: "Disiplin Waktu", desc: "Hadir tepat waktu, patuhi jadwal belajar" },
    { icon: "👔", title: "Seragam Lengkap", desc: "Memakai seragam sesuai aturan dan rapi" },
    { icon: "🚫", title: "Larangan Barang Terlarang", desc: "HP saat pelajaran, rokok, dan narkoba dilarang" },
    { icon: "🤝", title: "Etika & Sopan Santun", desc: "Hormati guru, karyawan, dan sesama siswa" }
];

const ekskulData = [
    { name: "OSIS", desc: "Organisasi siswa, pengembangan leadership", img: "assets/images/ekstrakurikuler/osis.png", instagram: "osis_smansabintara", link: "https://instagram.com/osis_smansabintara" },
    { name: "Taekwondo", desc: "Latihan bela diri, disiplin, sportivitas", img: "assets/images/ekstrakurikuler/taekwondo.png", instagram: "taekwondomartapuraclub", link: "https://instagram.com/taekwondomartapuraclub" },
    { name: "Pramuka", desc: "Kepemimpinan, cinta alam, kemandirian", img: "assets/images/ekstrakurikuler/pramuka.png", instagram: "prasmansa_bintaraa", link: "https://instagram.com/prasmansa_bintaraa" },
    { name: "PMR", desc: "Palang Merah Remaja, pertolongan pertama", img: "assets/images/ekstrakurikuler/pmr.png", instagram: "pmrsmansabintara", link: "https://instagram.com/pmrsmansabintara" },
    { name: "Paskibraka", desc: "Latihan baris-berbaris, jiwa nasionalisme", img: "assets/images/ekstrakurikuler/paskibraka.png", instagram: "pasusda.smansabintara", link: "https://instagram.com/pasusda.smansabintara" },
    { name: "Basket", desc: "Olahraga tim, kompetisi, kebugaran", img: "assets/images/ekstrakurikuler/basket.png", instagram: "basketball.bintara", link: "https://instagram.com/basketball.bintara" },
    { name: "KIR", desc: "Penelitian, inovasi, lomba ilmiah", img: "assets/images/ekstrakurikuler/kir.png", instagram: "kir_smansa_bintara", link: "https://instagram.com/kir_smansa_bintara" },
    { name: "Futsal", desc: "Kecepatan, strategi, kerja sama tim", img: "assets/images/ekstrakurikuler/futsal.png", instagram: "smansabintarafc", link: "https://instagram.com/smansabintarafc" },
    { name: "Rohis", desc: "Pembinaan rohani, kegiatan keagamaan", img: "assets/images/ekstrakurikuler/rohis.png", instagram: "rohis_albadar.smansa", link: "https://instagram.com/rohis_albadar.smansa" },
    { name: "Seni", desc: "Tari, musik, teater, kreativitas", img: "assets/images/ekstrakurikuler/seni.png", instagram: "senismansabintara", link: "https://instagram.com/senismansabintara" }
];

const galleryData = [
    "assets/images/galeri/foto-1.jpg",
    "assets/images/galeri/foto-2.jpg",
    "assets/images/galeri/foto-3.jpg",
    "assets/images/galeri/foto-4.jpg",
    "assets/images/galeri/foto-5.jpg",
    "assets/images/galeri/foto-6.jpg"
];

function renderRules() {
    const grid = document.getElementById('rulesGrid');
    if (!grid) return;
    grid.innerHTML = rulesData.map(rule => `<div class="rule-card fade-up"><div class="rule-icon">${rule.icon}</div><h3>${rule.title}</h3><p>${rule.desc}</p></div>`).join('');
}

function renderEkskul() {
    const grid = document.getElementById('ekskulGrid');
    if (!grid) return;
    grid.innerHTML = ekskulData.map(eks => `<div class="ekskul-card fade-up" data-link="${eks.link}"><div class="ekskul-img"><img src="${eks.img}" alt="${eks.name}" onerror="this.src='https://placehold.co/400x300/4DA6FF/white?text=${eks.name}'"></div><div class="ekskul-info"><h3>${eks.name}</h3><p>${eks.desc}</p><div class="ekskul-instagram"><i class="fab fa-instagram"></i> @${eks.instagram}</div></div></div>`).join('');
    document.querySelectorAll('.ekskul-card').forEach(card => { card.addEventListener('click', (e) => { const link = card.getAttribute('data-link'); if (link) window.open(link, '_blank'); }); });
}

function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    grid.innerHTML = galleryData.map((img, i) => `<div class="gallery-item fade-up" data-img="${img}"><img src="${img}" alt="Galeri ${i+1}" onerror="this.src='https://placehold.co/600x400/cccccc/white?text=Foto'"></div>`).join('');
    document.querySelectorAll('.gallery-item').forEach(item => { item.addEventListener('click', () => { const src = item.getAttribute('data-img'); openLightbox(src); }); });
}

function openLightbox(src) { const lb = document.getElementById('lightbox'); const lbImg = document.getElementById('lightboxImg'); if (lb && lbImg) { lbImg.src = src; lb.classList.add('active'); } }
function closeLightbox() { const lb = document.getElementById('lightbox'); if (lb) lb.classList.remove('active'); }

function typingEffect() {
    const text = "SMA Negeri 1 Martapura"; const el = document.getElementById('typingTitle');
    if (!el) return; el.innerHTML = ''; let i = 0;
    function type() { if (i < text.length) { el.innerHTML += text.charAt(i); i++; setTimeout(type, 80); } }
    type();
}

function navbarScroll() { const nav = document.getElementById('navbar'); window.addEventListener('scroll', () => { if (window.scrollY > 50) nav.classList.add('scrolled'); else nav.classList.remove('scrolled'); }); }
function parallax() { const bg = document.querySelector('.hero-bg'); window.addEventListener('scroll', () => { if (bg) bg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.2}px)`; }); }
function scrollReveal() { const observer = new IntersectionObserver((entries) => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); }); }, { threshold: 0.1 }); document.querySelectorAll('.fade-up').forEach(el => observer.observe(el)); }
function mobileMenu() { const toggle = document.getElementById('menuToggle'); const menu = document.getElementById('navMenu'); if (toggle && menu) { toggle.addEventListener('click', () => menu.classList.toggle('active')); document.querySelectorAll('.nav-link').forEach(link => { link.addEventListener('click', () => menu.classList.remove('active')); }); } }
function smoothScroll() { document.querySelectorAll('a[href^="#"]').forEach(anchor => { anchor.addEventListener('click', function(e) { e.preventDefault(); const target = document.querySelector(this.getAttribute('href')); if (target) target.scrollIntoView({ behavior: 'smooth' }); }); }); }
function hideLoading() { const loader = document.getElementById('loading-screen'); setTimeout(() => { if (loader) { loader.style.opacity = '0'; setTimeout(() => loader.style.display = 'none', 500); } }, 1200); }
function scrollIndicator() { const ind = document.querySelector('.scroll-indicator'); if (ind) { ind.addEventListener('click', () => { document.querySelector('#peraturan')?.scrollIntoView({ behavior: 'smooth' }); }); } }

document.addEventListener('DOMContentLoaded', () => {
    renderRules(); renderEkskul(); renderGallery(); typingEffect(); navbarScroll(); parallax(); scrollReveal(); mobileMenu(); smoothScroll(); hideLoading(); scrollIndicator();
    const lb = document.getElementById('lightbox'); const closeBtn = document.querySelector('.close-lightbox');
    if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    document.querySelectorAll('.rule-card, .ekskul-card, .gallery-item, .kontak-card, .visi-misi-card, .quote-card').forEach(el => el.classList.add('fade-up'));
});