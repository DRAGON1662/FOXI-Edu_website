// --- Базовий префікс ---
// Тестовий хостинг: '/temp-to-remove-later'
// Продакшн: ''
const basePath = '';

// Функція для завантаження header і footer
async function loadHeaderFooter() {
    try {
        const prefix = window.location.pathname.includes('/pages/') ? '../' : '';

        // --- Header ---
        const headerContainer = document.querySelector('header');
        if (headerContainer) {
            let res = await fetch(`${basePath}/components/header.html`);
            let html = await res.text();

            // Префікс до локальних href і src
            html = html.replace(/(src|href)="(?!https?:\/\/|\/)/g, `$1="${basePath}/`);

            headerContainer.innerHTML = html;

            // Mobile menu toggle
            const hamburgerBtn = document.getElementById("hamburger-btn");
            const mobileMenu = document.getElementById("mobile-menu");
            if (hamburgerBtn && mobileMenu) {
                hamburgerBtn.addEventListener("click", function () {
                    mobileMenu.classList.toggle("open");
                    hamburgerBtn.classList.toggle("open");
                    document.body.classList.toggle("menu-open");
                });
                mobileMenu.addEventListener("click", function () {
                    mobileMenu.classList.remove("open");
                    hamburgerBtn.classList.remove("open");
                    document.body.classList.remove("menu-open");
                });
            }
        }

        // --- Footer ---
        const footerContainer = document.querySelector('footer');
        if (footerContainer) {
            let res = await fetch(`${basePath}/components/footer.html`);
            let html = await res.text();

            // Префікс до локальних href і src
            html = html.replace(/(src|href)="(?!https?:\/\/|\/)/g, `$1="${basePath}/`);

            footerContainer.innerHTML = html;
        }

    } catch (err) {
        console.error('Error loading header/footer:', err);
    }
}

// Виклик функції
loadHeaderFooter();
