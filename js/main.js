/**
 * main.js — ЖК «Зелёная Роща»
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initBurger();
  initFadeIn();
  initModal();
  initForms();
  initPhoneMasks();
});

/* ===== Шапка — тень при скролле ===== */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ===== Бургер-меню ===== */
function initBurger() {
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const overlay = document.getElementById('navOverlay');

  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('open');
    if (overlay) overlay.classList.toggle('show');
  });

  if (overlay) {
    overlay.addEventListener('click', closeMenu);
  }

  // Закрыть при клике на ссылку
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
  });

  function closeMenu() {
    burger.classList.remove('active');
    nav.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
  }
}

/* ===== Fade-in при скролле ===== */
function initFadeIn() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ===== Модальное окно ===== */
function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  if (!overlay) return;

  // Кнопки, открывающие модалку
  const triggers = ['headerCta', 'heroCta', 'aboutCta', 'ctaBtn'];
  triggers.forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => openModal());
  });

  // Кнопки планировок
  document.querySelectorAll('.plan-cta').forEach(btn => {
    btn.addEventListener('click', () => openModal());
  });

  // Закрытие
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function openModal() {
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
}

/* ===== Формы ===== */
function initForms() {
  // Основная форма
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('formName');
      const phone = document.getElementById('formPhone');

      name.classList.remove('error');
      phone.classList.remove('error');

      let valid = true;
      if (!name.value.trim()) { name.classList.add('error'); valid = false; }
      if (phone.value.replace(/\D/g, '').length < 11) { phone.classList.add('error'); valid = false; }
      if (!valid) return;

      contactForm.style.display = 'none';
      formSuccess.classList.add('show');
    });
  }

  // Модальная форма
  const modalForm = document.getElementById('modalForm');
  const modalSuccess = document.getElementById('modalSuccess');

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName');
      const phone = document.getElementById('modalPhone');

      name.classList.remove('error');
      phone.classList.remove('error');

      let valid = true;
      if (!name.value.trim()) { name.classList.add('error'); valid = false; }
      if (phone.value.replace(/\D/g, '').length < 11) { phone.classList.add('error'); valid = false; }
      if (!valid) return;

      modalForm.style.display = 'none';
      modalSuccess.classList.add('show');
    });
  }
}

/* ===== Маска телефона ===== */
function initPhoneMasks() {
  document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '');
      if (val.length === 0) { e.target.value = ''; return; }
      if (val[0] === '8') val = '7' + val.slice(1);
      if (val[0] !== '7') val = '7' + val;

      let f = '+7';
      if (val.length > 1) f += ' (' + val.slice(1, 4);
      if (val.length > 4) f += ') ' + val.slice(4, 7);
      if (val.length > 7) f += '-' + val.slice(7, 9);
      if (val.length > 9) f += '-' + val.slice(9, 11);

      e.target.value = f;
    });
  });
}
