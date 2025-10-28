const prefix = window.location.pathname.includes('/pages/') ? '../' : '';

async function loadFormModal(containerSelector = 'body', formAction = `${prefix}php/send_form.php`) {
  try {
    // 1. Підвантажуємо HTML модалки
    const response = await fetch(`${basePath}/components/formModal.html`);
    const html = await response.text();
    const container = document.querySelector(containerSelector);
    container.insertAdjacentHTML('beforeend', html);

    // 2. Елементи модалки
    const modal = document.getElementById('loginModal');
    const selectField = document.getElementById("service-select");
    const closeBtn = modal.querySelector('.close');
    const form = document.getElementById("modal-form");
    const successMessage = document.getElementById("form-response");
    const phoneInput = document.getElementById('phone');

    // 3. Маска телефону
    if (phoneInput) {
      phoneInput.addEventListener('input', function (e) {
        const x = e.target.value.replace(/\D/g, '').match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
        e.target.value = !x[2]
          ? x[1]
          : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
      });
    }

    // 4. Делегування подій — відкриття модалки
    document.addEventListener('click', e => {
      const btn = e.target.closest('.openModal');
      if (!btn) return;

      const option = btn.getAttribute("data-option") || "";
      if (selectField) selectField.value = option;

      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      successMessage.style.display = "none";
      form.style.display = "flex";
    });

    // 5. Закриття модалки
    function closeModal() {
      modal.style.display = "none";
      document.body.style.overflow = "";
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    window.addEventListener("click", e => { if (e.target === modal) closeModal(); });

    // 6. Відправка форми через AJAX
    form.addEventListener("submit", e => {
      e.preventDefault();
      const formData = new FormData(form);

      fetch(formAction, { method: "POST", body: formData })
        .then(res => res.text())
        .then(data => {
          successMessage.innerHTML = data;
          successMessage.style.display = "block";
          form.reset();

          setTimeout(() => {
            successMessage.style.display = "none";
            successMessage.innerHTML = "";
            form.style.display = "flex";
            closeModal();
          }, 3000);
        })
        .catch(err => {
          successMessage.innerHTML = "Сталася помилка. Спробуйте ще раз.";
          successMessage.style.display = "block";
          console.error(err);
        });
    });

  } catch (err) {
    console.error('Error loading modal:', err);
  }
}

// Виклик функції: вставляє модалку у body і відправляє форму на /php/send_form.php
loadFormModal();
