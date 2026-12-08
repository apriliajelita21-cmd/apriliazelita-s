// =====================================
// ZELITA.FRAMES - JAVASCRIPT
// =====================================

// 1. NAVBAR AKTIF SAAT DI-SCROLL
const links = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
    let current = 'home';

    document.querySelectorAll('section[id]').forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
            current = section.id;
        }
    });

    links.forEach(link => {
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// 2. BUKA / TUTUP MENU HP
function toggleMenu() {
    const menu = document.getElementById('mMenu');
    menu.classList.toggle('show');
}

// 3. KLIK MENU HP -> MENU OTOMATIS NUTUP
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mMenu').classList.remove('show');
    });
});

// 4. KLIK FOTO GALERI -> FOTO JADI GEDE
document.querySelectorAll('.g-item img').forEach(img => {
    img.addEventListener('click', () => {

        // Buat layar hitam
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 999;
            cursor: pointer;
        `;

        // Foto yang digedein
        const bigImg = document.createElement('img');
        bigImg.src = img.src;
        bigImg.style.cssText = `
            max-width: 90%;
            max-height: 85%;
            border-radius: 20px;
            border: 5px solid white;
        `;

        overlay.appendChild(bigImg);
        document.body.appendChild(overlay);

        // Klik dimana aja buat nutup
        overlay.addEventListener('click', () => {
            overlay.remove();
        });
    });
});