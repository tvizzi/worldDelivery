/* header.js — World Delivery */

const WD_HEADER = [
'<header class="site-header">',
' <div class="container header-top">',
' <a href="index.html" class="logo"><img src="images/logo.svg" alt="World Delivery"></a>',
' <nav class="main-nav" id="mainNav">',
' <a href="about.html" data-p="about">О компании</a>',
' <button class="nav-dropdown-toggle" id="svcToggle" aria-expanded="false">',
' Услуги',
' <svg viewBox="0 0 10 6"><path d="M0 0l5 6 5-6z"/></svg>',
' </button>',
' <a href="documents.html" data-p="documents">Документы</a>',
' <a href="partnership.html" data-p="partnership">Сотрудничество</a>',
' <a href="contacts.html" data-p="contacts">Контакты</a>',
' </nav>',
' <div class="header-right">',
' <a href="tel:+79219826098" class="header-phone">+7 (921) 982-60-98</a>',
' <button class="btn-request" onclick="openModal()">Заявка</button>',
' <button class="burger" id="burgerBtn" aria-label="Меню">',
' <span></span><span></span><span></span>',
' </button>',
' </div>',
' </div>',
' <div class="services-mega" id="svcMega">',
' <div class="container">',
' <div class="mega-inner">',
' <div class="mega-col">',
' <h6>Железнодорожные перевозки</h6>',
' <a href="lashing.html" class="mega-link"><strong>Ж/Д Крепление и Увязка</strong><span>Разработка схем, согласование НТУ/МТУ</span></a>',
' <a href="rolling-stock.html" class="mega-link"><strong>Подвижной Состав</strong><span>Полувагоны, платформы, крытые вагоны</span></a>',
' <a href="containers.html" class="mega-link"><strong>Контейнерные Перевозки</strong><span>Погрузка, отправка, доставка</span></a>',
' </div>',
' <div class="mega-col">',
' <h6>Другие направления</h6>',
' <a href="sea-services.html" class="mega-link"><strong>Морские Перевозки</strong><span>Северный морской путь и порты</span></a>',
' <a href="rental-services.html" class="mega-link"><strong>Аренда Спецтехники</strong><span>Автокраны, полуприцепы, оборудование</span></a>',
' </div>',
' <div class="mega-col">',
' <h6>Дополнительно</h6>',
' <a href="customs.html" class="mega-link"><strong>Таможенное оформление</strong><span>Международные перевозки</span></a>',
' <a href="storage.html" class="mega-link"><strong>Хранение грузов</strong><span>Открытые площадки и склады</span></a>',
' <a href="oilfields.html" class="mega-link"><strong>Доставка на месторождения</strong><span>Полуостров Ямал и Север</span></a>',
' </div>',
' </div>',
' <a href="services.html" class="mega-all">Все услуги →</a>',
' </div>',
' </div>',
'</header>',
'<div class="modal-overlay" id="requestModal">',
' <div class="modal-box">',
' <button class="modal-close" onclick="closeModal()">&times;</button>',
' <h3>Оставить заявку</h3>',
' <p class="sub">Специалист свяжется с вами в течение часа</p>',
' <form id="requestForm" onsubmit="submitForm(event)">',
' <input type="text" placeholder="Ваше имя или компания" required>',
' <input type="tel" placeholder="+7 (___) ___-__-__" required>',
' <select>',
' <option value="" disabled selected>Выберите услугу...</option>',
' <option>Ж/Д крепление и увязка</option>',
' <option>Подвижной состав (аренда)</option>',
' <option>Контейнерные перевозки</option>',
' <option>Морские перевозки</option>',
' <option>Аренда спецтехники</option>',
' <option>Другое</option>',
' </select>',
' <input type="text" placeholder="Откуда → Куда">',
' <textarea placeholder="Описание груза (тип, вес, объём)" rows="3"></textarea>',
' <button type="submit" class="btn-request" style="width:100%;height:50px;font-size:14px;">Отправить заявку</button>',
' </form>',
' </div>',
'</div>'
].join('\n');

function loadHeader(activePage) {
var div = document.createElement('div');
div.innerHTML = WD_HEADER;
document.body.insertBefore(div.firstChild, document.body.firstChild);
document.body.insertBefore(div.firstChild, document.body.children[1]);

// Mark active nav link
document.querySelectorAll('.main-nav a[data-p]').forEach(function(a) {
if (a.getAttribute('data-p') === activePage) {
a.classList.add('active');
}
});

// Services dropdown
var toggle = document.getElementById('svcToggle');
var mega = document.getElementById('svcMega');

if (toggle && mega) {
toggle.addEventListener('click', function(e) {
e.stopPropagation();
var isOpen = mega.classList.toggle('open');
toggle.classList.toggle('open', isOpen);
toggle.setAttribute('aria-expanded', isOpen);
});

document.addEventListener('click', function(e) {
if (!e.target.closest('.site-header')) {
mega.classList.remove('open');
toggle.classList.remove('open');
toggle.setAttribute('aria-expanded', 'false');
}
});
}

// Burger
var burger = document.getElementById('burgerBtn');
var nav = document.getElementById('mainNav');

if (burger && nav) {
burger.addEventListener('click', function() {
nav.classList.toggle('open');
var spans = burger.querySelectorAll('span');
var isOpen = nav.classList.contains('open');
document.body.classList.toggle('menu-open', isOpen);
document.querySelector('.site-header').classList.toggle('menu-open', isOpen);
if (!isOpen && mega && toggle) {
mega.classList.remove('open');
toggle.classList.remove('open');
toggle.setAttribute('aria-expanded', 'false');
}
if (isOpen) {
spans[0].style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
spans[1].style.opacity = '0';
spans[2].style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
} else {
spans.forEach(function(s) { s.removeAttribute('style'); });
}
});
}

// Reset mobile menu when the window becomes wide
window.addEventListener('resize', function() {
if (window.innerWidth > 1000 && nav && nav.classList.contains('open')) {
nav.classList.remove('open');
document.body.classList.remove('menu-open');
document.querySelector('.site-header').classList.remove('menu-open');
if (burger) burger.querySelectorAll('span').forEach(function(s) { s.removeAttribute('style'); });
}
});

// Modal close on backdrop
document.addEventListener('click', function(e) {
var modal = document.getElementById('requestModal');
if (modal && e.target === modal) closeModal();
});
}

function openModal() {
var m = document.getElementById('requestModal');
if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeModal() {
var m = document.getElementById('requestModal');
if (m) { m.classList.remove('active'); document.body.style.overflow = ''; }
}

function submitForm(e) {
e.preventDefault();
alert('Спасибо! Заявка принята. Специалист свяжется с вами в течение часа.');
e.target.reset();
closeModal();
}