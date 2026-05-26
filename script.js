document.addEventListener('DOMContentLoaded', function() {

  // --- 1. Плавная прокрутка для всех внутренних ссылок (якоря) ---
  // Находим все ссылки, у которых href начинается с #, кроме тех, что ведут на #
  const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href'); 
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // --- 2. Логотип в шапке (возврат наверх) ---
  const logoLink = document.querySelector('.main-header__logo');
  if (logoLink) {
    logoLink.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- 3. Кнопка переключения языка (пока просто заглушка) ---
  const langBtn = document.getElementById('mainLangBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function() {
      alert('Английская версия пока в разработке. Приходите позже!');
    });
  }

  // --- 4. Кнопка "Обсудить проект" в hero и внизу секции услуг ---
  const discussBtns = document.querySelectorAll('#heroDiscussBtn, .btn-services--dark');
  discussBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      alert('Форма для связи откроется совсем скоро. А пока напишите нам на почту hi@luci-digital.com');
    });
  });

  // --- 5. Кнопка "Услуги" в hero — прокрутка к секции услуг ---
  const servicesBtn = document.getElementById('heroServicesBtn');
  if (servicesBtn) {
    servicesBtn.addEventListener('click', function() {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // --- 6. Все кнопки "Заказать" в карточках услуг ---
  const orderButtons = document.querySelectorAll('.service-card__btn');
  orderButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      alert('Спасибо за интерес! Наш менеджер свяжется с вами в ближайшее время.');
    });
  });

  // --- 7. Кнопки в карточках портфолио (Узнать подробнее / Посмотреть / Подробнее) ---
  const portfolioButtons = document.querySelectorAll('.portfolio-item .portfolio-item__header svg');
  portfolioButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      alert('Страница проекта в разработке. Загляните позже!');
    });
  });

  // --- 8. Кнопка "Рассчитать проект (скоро)" ---
  const calcBtn = document.querySelector('.btn-services--outline');
  if (calcBtn) {
    calcBtn.addEventListener('click', function() {
      alert('Калькулятор проекта появится в ближайшем обновлении. Следите за новостями!');
    });
  }

});
