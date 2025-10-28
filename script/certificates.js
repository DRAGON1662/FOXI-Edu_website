async function findCertificate() {
    const input = document.getElementById("searchInput");
    const result = document.getElementById("result");
    const value = input.value.trim();

    result.innerHTML = ""; // очистити попередній результат

    // Валідація — повинно бути мінімум 2 слова
    const parts = value.split(/\s+/);
    if (parts.length < 2) {
        result.innerHTML = `<div class="error"><i class="fa-solid fa-circle-exclamation"></i> Будь ласка, введіть і ім’я, і прізвище.</div>`;
        return;
    }

    const name1 = parts[0].toLowerCase();
    const name2 = parts[1].toLowerCase();

    try {
        // Отримуємо список файлів із PHP
        const response = await fetch('../php/certificates_list.php');
        const files = await response.json();

        let foundFile = null;

        files.forEach(file => {
            const clean = file.replace(/\.(jpg|jpeg|png)$/i, '').toLowerCase();

            // 🔹 підтримуємо обидва варіанти назв: "Петренко Петро" і "Петренко-Петро"
            const parts = clean.split(/[\s\-]+/);

            if (parts.length >= 2) {
                const [last, first] = parts;

                if (
                    (last === name1 && first === name2) ||
                    (last === name2 && first === name1)
                ) {
                    foundFile = file;
                }
            }
        });

        if (foundFile) {
            result.innerHTML = `
                <div class="cert-card">
                    <img src="../certificates/${foundFile}" alt="Ваш сертифікат">
                </div>
                <br>
                <a href="../certificates/${foundFile}" download class="download-btn">
                    <i class="fa-solid fa-download"></i> Завантажити сертифікат
                </a>
            `;
        } else {
            result.innerHTML = `
                <div class="error">
                    Сертифікат не знайдено 😔<br>
                    Перевірте правильність введення прізвища та імені у форматі 
                    &laquo;Петренко&nbsp;Петро&raquo;
                </div>`;
        }
    } catch (err) {
        console.error(err);
        result.innerHTML = `<div class="error"><i class="fa-solid fa-triangle-exclamation"></i> Помилка під час пошуку. Перевірте підключення до сервера.</div>`;
    }
}
