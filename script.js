let currentPage = 'splash';
let cartCount = 3;

window.addEventListener('DOMContentLoaded', () => {
  // Splash screen timeout
  setTimeout(() => {
    showPage('home');
  }, 2000);
});

function showPage(name) {
  const pages = document.querySelectorAll('.page');
  const next = document.getElementById('page-' + name);
  
  if (!next) return;

  // Скрываем все страницы
  pages.forEach(p => {
    p.classList.add('hidden');
    p.classList.remove('slide-out');
  });

  // Показываем нужную
  next.classList.remove('hidden');
  
  // Обновляем состояние навигации
  updateNavState(name);

  currentPage = name;

  // Анимация полоски в профиле
  if (name === 'profile') {
    setTimeout(() => {
      const fill = document.getElementById('prog-fill');
      if (fill) fill.style.width = '63%';
    }, 100);
  }
}

function navClick(el, pageName) {
  ripple(el);
  showPage(pageName);
}

function updateNavState(pageName) {
  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach(btn => {
    // Находим кнопку по тексту или логике (упрощенно)
    const text = btn.innerText.toLowerCase();
    btn.classList.remove('active');
    
    if (pageName === 'home' && text.includes('главная')) btn.classList.add('active');
    if (pageName === 'cart' && text.includes('корзина')) btn.classList.add('active');
    if (pageName === 'profile' && text.includes('профиль')) btn.classList.add('active');
    if (pageName === 'search' && text.includes('поиск')) btn.classList.add('active');
    if (pageName === 'fav' && text.includes('избранное')) btn.classList.add('active');
  });
}

function ripple(el) {
  const r = document.createElement('span');
  r.className = 'ripple-circle';
  el.appendChild(r);
  setTimeout(() => r.remove(), 500);
}

function checkoutClick() {
  const t = document.getElementById('toast');
  t.textContent = "Заказ оформлен! 🎉";
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}