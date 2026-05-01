const teachersData = [
    { no: 1, name: "PERCOBAAN [NAMA GURU]", subject: "Kepala Sekolah", status: "PNS" },
    { no: 2, name: "PERCOBAAN [NAMA GURU]", subject: "Matematika", status: "PNS" },
    { no: 3, name: "PERCOBAAN [NAMA GURU]", subject: "Fisika", status: "PNS" },
    { no: 4, name: "PERCOBAAN [NAMA GURU]", subject: "Kimia", status: "PNS" },
    { no: 5, name: "PERCOBAAN [NAMA GURU]", subject: "Biologi", status: "PNS" },
    { no: 6, name: "PERCOBAAN [NAMA GURU]", subject: "Pendidikan Agama", status: "PNS" },
    { no: 7, name: "PERCOBAAN [NAMA GURU]", subject: "Bahasa Indonesia", status: "PNS" },
    { no: 8, name: "PERCOBAAN [NAMA GURU]", subject: "Bahasa Inggris", status: "PNS" },
    { no: 9, name: "PERCOBAAN [NAMA GURU]", subject: "Sejarah", status: "PNS" },
    { no: 10, name: "PERCOBAAN [NAMA GURU]", subject: "Geografi", status: "PNS" },
    { no: 11, name: "PERCOBAAN [NAMA GURU]", subject: "Ekonomi", status: "PNS" },
    { no: 12, name: "PERCOBAAN [NAMA GURU]", subject: "Sosiologi", status: "PNS" },
    { no: 13, name: "PERCOBAAN [NAMA GURU]", subject: "Informatika", status: "PNS" },
    { no: 14, name: "PERCOBAAN [NAMA GURU]", subject: "Penjas Orkes", status: "PNS" },
    { no: 15, name: "PERCOBAAN [NAMA GURU]", subject: "Seni Budaya", status: "PNS" },
    { no: 16, name: "PERCOBAAN [NAMA GURU]", subject: "Prakarya", status: "PNS" },
    { no: 17, name: "PERCOBAAN [NAMA GURU]", subject: "BK", status: "PNS" },
    { no: 18, name: "PERCOBAAN [NAMA GURU]", subject: "Bahasa Arab", status: "Honorer" },
    { no: 19, name: "PERCOBAAN [NAMA GURU]", subject: "Antropologi", status: "Honorer" },
    { no: 20, name: "PERCOBAAN [NAMA GURU]", subject: "Kimia", status: "Honorer" }
];

const studentData = { male: 495, female: 485, total: 980 };

function renderTeacherTable() {
    const tbody = document.getElementById('teacherTableBody');
    if (!tbody) return;
    tbody.innerHTML = teachersData.map(t => `<tr class="fade-up"><td>${t.no}</td><td><strong>${t.name}</strong></td><td><span class="subject-tag">${t.subject}</span></td><td>${t.status}</td></tr>`).join('');
}

function updateStats() {
    document.getElementById('totalGuru').innerText = teachersData.length;
    document.getElementById('totalSiswa').innerText = studentData.total.toLocaleString();
    document.getElementById('totalLaki').innerText = studentData.male.toLocaleString();
    document.getElementById('totalPerempuan').innerText = studentData.female.toLocaleString();
    document.getElementById('summaryTotal').innerText = studentData.total.toLocaleString();
    document.getElementById('summaryLaki').innerText = studentData.male.toLocaleString();
    document.getElementById('summaryPerempuan').innerText = studentData.female.toLocaleString();
    const persenLaki = (studentData.male / studentData.total * 100).toFixed(1);
    const persenPerempuan = (studentData.female / studentData.total * 100).toFixed(1);
    document.getElementById('persenLaki').innerText = persenLaki + '%';
    document.getElementById('persenPerempuan').innerText = persenPerempuan + '%';
    document.getElementById('barLaki').style.width = persenLaki + '%';
    document.getElementById('barPerempuan').style.width = persenPerempuan + '%';
}

function navbarScroll() { const nav = document.getElementById('navbar'); window.addEventListener('scroll', () => { if (window.scrollY > 50) nav.classList.add('scrolled'); else nav.classList.remove('scrolled'); }); }
function scrollReveal() { const observer = new IntersectionObserver((entries) => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); }); }, { threshold: 0.1 }); document.querySelectorAll('.fade-up').forEach(el => observer.observe(el)); }
function mobileMenu() { const toggle = document.getElementById('menuToggle'); const menu = document.getElementById('navMenu'); if (toggle && menu) { toggle.addEventListener('click', () => menu.classList.toggle('active')); document.querySelectorAll('.nav-link').forEach(link => { link.addEventListener('click', () => menu.classList.remove('active')); }); } }
function hideLoading() { const loader = document.getElementById('loading-screen'); setTimeout(() => { if (loader) { loader.style.opacity = '0'; setTimeout(() => loader.style.display = 'none', 500); } }, 1000); }

document.addEventListener('DOMContentLoaded', () => {
    renderTeacherTable(); updateStats(); navbarScroll(); scrollReveal(); mobileMenu(); hideLoading();
    document.querySelectorAll('.stat-card, .summary-card, tr').forEach(el => el.classList.add('fade-up'));
});