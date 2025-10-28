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
                container.style.display = "none";
            }
        }

        // Додатково можна зробити невеликий "дебаунс", щоб не спрацьовувало занадто часто
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => { }, 100);
    });




    // В копірайт вставляємо поточний рік
    const yearCopy = document.getElementById("year");
    if(yearCopy) {yearCopy.textContent = new Date().getFullYear();}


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

