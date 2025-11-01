
const HEADER_HTML = `
<header class="header">
  <div class="header-content">
    <div class="title-section">
      <a href="main.html" style="text-decoration: none; color: inherit;">
        <div class="title">
          <h1>TheOrangeSun.by</h1>
          <p>Турагентство "Оранжевое солнце"</p>
          <img src="sunny_2790233.png" alt="Солнце">
        </div>
      </a>
    </div>
    <div class="contact-info">
      г. Минск, ул. Туристическая, дом 9, комн.5,<br />
      тел. +375ххххххххх, +375ххххххххх,<br />
      e-mail: хххххх@хххх.by
    </div>
  </div>
  <div class="header-buttons">
    <a class="nav-btn" href="login.html">Вход</a>
    <a class="nav-btn" href="register.html">Регистрация</a>
    <a href="help.html" class="nav-btn">Справка</a>
  </div>
</header>

<div class="background-div">
  <button class="burger">☰</button>
  <nav class="nav-menu" id="nav-menu">
    <a class="nav-btn" href="about.html">О ТУРАГЕНТСТВЕ</a>
    <a class="nav-btn" href="search.html">ПОИСК ТУРОВ</a>
    <a class="nav-btn" href="main.html">СТРАНЫ</a>
    <a class="nav-btn" href="logIn.html">ЛИЧНЫЙ КАБИНЕТ</a>
  </nav>
</div>
`;

const FOOTER_HTML = `
<footer class="site-footer">
  <div class="footer-container">
    <div class="footer-info">
      <p>Частное предприятие "Оранжевое солнце"</p>
      <p>г. Минск, ул. Туристическая, дом 9, комн.5,</p>
      <p>УНП ххххххххх</p>
      <p>тел. +375ххххххххх, +375ххххххххх</p>
      <p>e-mail: хххххх@хххх.by</p>
      <p>Свидетельство о государственной регистрации №999999999 от 22 января 2022 года</p>
      <p>Время работы: с 9 до 22 ежедневно без перерывов и выходных.</p>
    </div>
    <div class="footer-social">
      <p>Мы в соцсетях:</p>
      <div class="social-emojis">
        <span class="social-emoji">📱</span>
        <span class="social-emoji">💬</span>
        <span class="social-emoji">📸</span>
        <span class="social-emoji">📘</span>
        <span class="social-emoji">🐦</span>
        <span class="social-emoji">🎬</span>
      </div>
    </div>
    <div class="footer-back-to-top">
      <button class="back-to-top-btn">Наверх</button>
    </div>
  </div>
</footer>
`;



function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
  const menu = document.getElementById("nav-menu");
  if (menu) menu.classList.toggle("active");
}

function initComponents() {
  const burgers = document.querySelectorAll(".burger");
  burgers.forEach(burger => {
    burger.onclick = toggleMenu;
  });

  const backToTopBtn = document.querySelector(".back-to-top-btn");
  if (backToTopBtn) backToTopBtn.onclick = scrollToTop;
}

document.addEventListener("DOMContentLoaded", () => {
  const headerContainer = document.getElementById("header-container");
  if (headerContainer) headerContainer.innerHTML = HEADER_HTML;

  const footerContainer = document.getElementById("footer-container");
  if (footerContainer) footerContainer.innerHTML = FOOTER_HTML;

  initComponents();
});