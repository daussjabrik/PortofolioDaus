// Inisialisasi AOS (Animate on Scroll)
AOS.init({
    duration: 1000, // Kecepatan animasi (ms)
    offset: 120,    // Jarak scroll sebelum animasi muncul
    once: true,      // Animasi hanya jalan sekali
    easing: 'ease-out-cubic' 
});

// Logika Navbar Shadow saat Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = "1.5rem 10%";
        nav.style.boxShadow = "0 4px 20px rgba(0,0,0,0.03)";
    } else {
        nav.style.padding = "2rem 10%";
        nav.style.boxShadow = "none";
    }
});

// Smooth Scroll untuk link navigasi
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', (e) => {
        // Hanya jalankan jika link memiliki href internal (#)
        if (link.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});