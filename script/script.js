window.addEventListener('load', function () {
    const loaderWrapper = document.querySelector('.loader-wrapper');
    if (loaderWrapper) {
        loaderWrapper.style.display = 'none'; // Hide the loader
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const video = entry.target;
                video.src = video.dataset.src; // або video.play()
                observer.unobserve(video); // зняти спостереження, якщо більше не потрібно
            }
        });
    });

    // Отримуємо всі відео з атрибутом data-src
    const videos = document.querySelectorAll('video[data-src]');
    videos.forEach(video => observer.observe(video));


    const fadeInElements = document.querySelectorAll(".fade-in");

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // анімація один раз
            }
        });
    }, { threshold: 0.1 }); // елемент вважається видимим при 20% появи

    fadeInElements.forEach(el => fadeInObserver.observe(el));

    // Fade-in with left rotation

    const fadeInRotateElements = document.querySelectorAll(".fade-in-left-rotate");

    const fadeInRotateObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // один раз
            }
        });
    }, { threshold: 0.2 });

    fadeInRotateElements.forEach(el => fadeInRotateObserver.observe(el));

    const bumpInElements = document.querySelectorAll(".bump-in");

    const bumpInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // only animate once
            }
        });
    }, { threshold: 0.2 });

    bumpInElements.forEach(el => bumpInObserver.observe(el));

    // Header scroll effect
    const header = document.querySelector(".header");
    const logo = document.querySelector(".logo img");
    // To top button
    const upBtn = document.querySelector('.to-top');

    window.addEventListener("scroll", function () {
        const scrollPosition = window.pageYOffset;
        if (header) {
            if (scrollPosition > 100) {
                header.classList.add("scrolled");
                // logo.src = "img/Foxi-logo-1-invert.png";
            } else {
                header.classList.remove("scrolled");
                // logo.src = "img/Foxi-logo-1.png";
            }
        }
        if (upBtn) {
            if (scrollPosition > 700) {
                upBtn.classList.add("visible")
            } else {
                upBtn.classList.remove("visible")
            }
        }

    });
    const contactBtn = document.getElementById('contactBtn');
    const container = document.querySelector('.contact-buttons');

    // Toggle при кліку
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            container.classList.toggle('open');
        });
    }


    // Закривати при скролі
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        // Якщо кнопки відкриті — закриваємо
        if (container) {
            if (container.classList.contains('open')) {
                container.classList.remove('open');
            }
        }

        // Додатково можна зробити невеликий "дебаунс", щоб не спрацьовувало занадто часто
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => { }, 100);
    });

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


    // Modal functionality
    // phone mask in input
    if (document.getElementById('phone')) {
        document.getElementById('phone').addEventListener('input', function (e) {
            var x = e.target.value.replace(/\D/g, '').match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
            e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
        });
    }
    const modal = document.getElementById('loginModal');
    const openBtn = document.querySelectorAll('.openModal');
    const selectField = document.getElementById("service-select");
    const closeBtn = document.querySelector('.close');
    const form = document.getElementById("modal-form");
    const successMessage = document.getElementById("form-response");

    openBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            const option = btn.getAttribute("data-option");
            selectField.value = option; // вибирає потрібний варіант
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // вимикаємо скрол
            successMessage.style.display = "none";
            form.style.display = "flex";
        });
    });

    // Закриття
    closeBtn.addEventListener("click", closeModal);

    window.addEventListener("click", e => { if (e.target === modal) closeModal(); });

    function closeModal() {
        modal.style.display = "none";
        document.body.style.overflow = "";
    }

    // Імітація надсилання форми
    form.addEventListener("submit", e => {
        e.preventDefault();

        const formData = new FormData(form);

        fetch("/temp-to-remove-later/php/send_form.php", {                    //  <---- вказати шлях /php/send_form.php
            method: "POST",
            body: formData
        })
            .then(response => response.text())
            .then(data => {
                // Показуємо повідомлення у #form-response
                successMessage.innerHTML = data;
                successMessage.style.display = "block";

                // Очищуємо форму
                form.reset();

                // Закриваємо модалку через таймер
                setTimeout(() => {
                    successMessage.style.display = "none";  // ховаємо повідомлення
                    successMessage.innerHTML = "";          // очищаємо текст
                    form.style.display = "block";          // якщо потрібно, показуємо форму знову
                    closeModal();                           // функція закриття модалки
                }, 5000);
            })
            .catch(error => {
                successMessage.innerHTML = "Сталася помилка. Спробуйте ще раз.";
                successMessage.style.display = "block";
                console.error(error);
            });
    });


    // FAQ accordion
    const accordionCheckboxes = document.querySelectorAll(".accordion-checkbox");
    accordionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("click", function () {
            console.log(checkbox);

            if (this.checked) {
                accordionCheckboxes.forEach(cb => {
                    if (cb !== this) {
                        cb.checked = false;
                    }
                });
            }
        });
    });

    // Example usage for multiple columns
    smoothInfiniteUpScroll('.col-1', 20, 0);    // 1st column, no delay
    smoothInfiniteUpScroll('.col-2', 22, 1600); // 2nd column, 600ms delay
    smoothInfiniteUpScroll('.col-3', 18, 3200); // 3rd column, 1200ms delay


});

/**
 * Smooth infinite upward scroll for variable-height cards.
 * Works regardless of number or size of elements.
 * @param {string} colSelector - CSS selector for the column container.
 * @param {number} speed - Pixels per second.
 * @param {number} delay - Delay before animation starts (ms).
 */
function smoothInfiniteUpScroll(colSelector, speed = 30, delay = 0) {
    const col = document.querySelector(colSelector);
    if (!col) return;

    let offset = 0;
    let lastTimestamp = null;

    col.style.willChange = 'transform';
    // col.style.overflow = 'hidden'; // ensure content is clipped

    function animate(ts) {
        if (!lastTimestamp) lastTimestamp = ts;
        const delta = ts - lastTimestamp;
        lastTimestamp = ts;

        const distance = (speed * delta) / 1000;
        offset -= distance;

        const first = col.firstElementChild;
        if (!first) return;

        const firstHeight = first.offsetHeight + parseFloat(getComputedStyle(first).marginBottom || 0) + parseFloat(getComputedStyle(first).marginTop || 0);

        // When the first element fully leaves the container (top)
        if (Math.abs(offset) >= firstHeight) {
            offset += firstHeight; // adjust scroll offset to compensate
            col.appendChild(first); // move first to end
        }

        col.style.transform = `translateY(${offset}px)`;
        requestAnimationFrame(animate);
    }

    setTimeout(() => requestAnimationFrame(animate), delay);
}

