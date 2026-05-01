// ==================== DATA SISWA SNBP ====================
const snbpStudents = [
    { id: 1, name: "NAMA MURID [PERCOBAAN]", university: "UGM", universityFull: "Universitas Gadjah Mada", major: "Teknik Informatika", photo: "assets/images/snbp/siswa1.jpg", achievement: "Peringkat 1 Paralel" },
    { id: 2, name: "NAMA MURID [PERCOBAAN]", university: "UI", universityFull: "Universitas Indonesia", major: "Kedokteran", photo: "assets/images/snbp/siswa2.jpg", achievement: "Medali Emas OSN Biologi" },
    { id: 3, name: "NAMA MURID [PERCOBAAN]", university: "ITB", universityFull: "Institut Teknologi Bandung", major: "Teknik Sipil", photo: "assets/images/snbp/siswa3.jpg", achievement: "Juara 1 Olimpiade Matematika" },
    { id: 4, name: "NAMA MURID [PERCOBAAN]", university: "UNLAM", universityFull: "Universitas Lambung Mangkurat", major: "Manajemen", photo: "assets/images/snbp/siswa4.jpg", achievement: "Aktris Terbaik FLS2N" },
    { id: 5, name: "NAMA MURID [PERCOBAAN]", university: "UNMUL", universityFull: "Universitas Mulawarman", major: "Hukum", photo: "assets/images/snbp/siswa5.jpg", achievement: "Juara Debat Hukum" },
    { id: 6, name: "NAMA MURID [PERCOBAAN]", university: "UNAIR", universityFull: "Universitas Airlangga", major: "Psikologi", photo: "assets/images/snbp/siswa6.jpg", achievement: "Pendiri Komunitas Belajar" },
    { id: 7, name: "NAMA MURID [PERCOBAAN]", university: "UNDIP", universityFull: "Universitas Diponegoro", major: "Teknik Mesin", photo: "assets/images/snbp/siswa7.jpg", achievement: "Juara Robotik Nasional" },
    { id: 8, name: "NAMA MURID [PERCOBAAN]", university: "UNPAD", universityFull: "Universitas Padjadjaran", major: "Farmasi", photo: "assets/images/snbp/siswa8.jpg", achievement: "Juara 1 OSN Kimia" },
    { id: 9, name: "NAMA MURID [PERCOBAAN]", university: "UGM", universityFull: "Universitas Gadjah Mada", major: "Ekonomi", photo: "assets/images/snbp/siswa9.jpg", achievement: "Juara 1 OSN Ekonomi" },
    { id: 10, name: "NAMA MURID [PERCOBAAN]", university: "UNLAM", universityFull: "Universitas Lambung Mangkurat", major: "Teknik Lingkungan", photo: "assets/images/snbp/siswa10.jpg", achievement: "Duta Lingkungan Hidup" },
    { id: 11, name: "NAMA MURID [PERCOBAAN]", university: "UI", universityFull: "Universitas Indonesia", major: "Ilmu Komunikasi", photo: "assets/images/snbp/siswa11.jpg", achievement: "Juara 1 Lomba Jurnalistik" },
    { id: 12, name: "NAMA MURID [PERCOBAAN]", university: "ITB", universityFull: "Institut Teknologi Bandung", major: "Arsitektur", photo: "assets/images/snbp/siswa12.jpg", achievement: "Juara Desain Arsitektur" }
];

let currentFilter = "all";

// Fungsi render siswa
function renderStudents() {
    const grid = document.getElementById('studentGrid');
    if (!grid) {
        console.log("studentGrid tidak ditemukan");
        return;
    }
    
    // Filter data berdasarkan universitas
    let filteredStudents = snbpStudents;
    if (currentFilter !== "all") {
        filteredStudents = snbpStudents.filter(s => s.university === currentFilter);
        console.log("Filter aktif:", currentFilter, "Jumlah:", filteredStudents.length);
    }
    
    // Update counter display
    const displayCount = document.getElementById('displayCount');
    const totalSiswaCount = document.getElementById('totalSiswaCount');
    if (displayCount) {
        displayCount.innerHTML = `<span>Menampilkan ${filteredStudents.length} siswa dari ${snbpStudents.length} total</span>`;
    }
    if (totalSiswaCount) {
        totalSiswaCount.innerText = snbpStudents.length;
    }
    
    // Jika tidak ada data
    if (filteredStudents.length === 0) {
        grid.innerHTML = `
            <div style="text-align:center; grid-column:1/-1; padding:3rem;">
                <i class="fas fa-search" style="font-size:3rem; color:#ccc;"></i>
                <p style="margin-top:1rem;">Belum ada siswa yang lolos ke ${currentFilter}</p>
            </div>
        `;
        return;
    }
    
    // Render card siswa
    grid.innerHTML = filteredStudents.map(s => `
        <div class="student-card" data-university="${s.university}" data-id="${s.id}">
            <div class="student-photo">
                <img src="${s.photo}" alt="${s.name}" onerror="this.src='https://placehold.co/400x400/4DA6FF/white?text=${encodeURIComponent(s.name)}'">
                <div class="student-badge"><i class="fas fa-check-circle"></i> Lolos SNBP</div>
            </div>
            <div class="student-info">
                <h3 class="student-name">${s.name}</h3>
                <p class="student-univ"><i class="fas fa-university"></i> ${s.universityFull}</p>
                <p class="student-major"><i class="fas fa-book"></i> ${s.major}</p>
                <span class="student-achievement"><i class="fas fa-medal"></i> ${s.achievement}</span>
            </div>
        </div>
    `).join('');
    
    // Tambah event klik untuk lightbox ke setiap card
    document.querySelectorAll('.student-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Jangan trigger jika klik tombol atau link di dalam
            if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return;
            const img = card.querySelector('.student-photo img');
            if (img && img.src) {
                openLightbox(img.src);
            }
        });
    });
    
    // Tambah fade-up class untuk animasi
    document.querySelectorAll('.student-card').forEach((el, idx) => {
        el.classList.add('fade-up');
        setTimeout(() => {
            if (el.classList) el.classList.add('revealed');
        }, idx * 100);
    });
}

// Lightbox functions
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightbox.style.display = 'flex';
        lightbox.classList.add('active');
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        lightbox.classList.remove('active');
    }
}

// Setup filter buttons - VERSI PALAMG AMAN
function setupFilters() {
    // Tunggu sampai DOM benar-benar siap
    setTimeout(() => {
        const filterBtns = document.querySelectorAll('.filter-btn');
        console.log("Jumlah tombol filter ditemukan:", filterBtns.length);
        
        if (filterBtns.length === 0) {
            console.log("Tombol filter tidak ditemukan, coba lagi...");
            setTimeout(setupFilters, 500);
            return;
        }
        
        filterBtns.forEach(btn => {
            // Hapus event listener lama (jika ada)
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const filterValue = this.getAttribute('data-filter');
                console.log("Tombol diklik:", filterValue);
                
                // Update active class
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.classList.remove('active');
                });
                this.classList.add('active');
                
                // Update filter dan render ulang
                currentFilter = filterValue;
                renderStudents();
                
                // Scroll ke grid
                const grid = document.getElementById('studentGrid');
                if (grid) {
                    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }, 100);
}

// Navbar scroll effect
function navbarScrollEffect() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Scroll Reveal Animation
function scrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

// Mobile menu toggle
function mobileMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        // Hapus event listener lama
        const newToggle = menuToggle.cloneNode(true);
        menuToggle.parentNode.replaceChild(newToggle, menuToggle);
        
        newToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }
}

// Hide loading screen
function hideLoadingScreen() {
    const loader = document.getElementById('loading-screen');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1000);
    }
}

// Inisialisasi utama
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM siap, memuat data...");
    
    // Render awal
    renderStudents();
    
    // Setup filter
    setupFilters();
    
    // Efek lainnya
    navbarScrollEffect();
    scrollReveal();
    mobileMenuToggle();
    hideLoadingScreen();
    
    // Lightbox close
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.querySelector('.close-lightbox');
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }
});

// Backup: jika ada tombol filter yang muncul setelah load
window.addEventListener('load', function() {
    console.log("Window loaded, memastikan filter terpasang...");
    setupFilters();
});