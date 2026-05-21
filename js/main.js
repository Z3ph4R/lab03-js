// js/main.js
document.addEventListener('DOMContentLoaded', init);

function init() {
    initActiveNav();
    initMobileMenu();
    initThemeToggle();
    initBackToTop();
    initFooterYear();
    initTableFilters();
}

// ====================== АКТИВНА НАВІГАЦІЯ ======================
function initActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-list a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href').split('/').pop();
        if (currentPath === href || 
            (currentPath === 'index.html' && href === 'index.html') ||
            (currentPath === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ====================== МОБІЛЬНЕ МЕНЮ ======================
function initMobileMenu() {
    const burger = document.querySelector('.burger');
    const navList = document.querySelector('.nav-list');

    if (!burger || !navList) return;

    burger.addEventListener('click', () => {
        navList.classList.toggle('active');
        burger.setAttribute('aria-expanded', navList.classList.contains('active'));
    });

    navList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
}

// ====================== ПЕРЕМИКАЧ ТЕМИ (головне для всіх сторінок) ======================
function initThemeToggle() {
    const toggleBtn = document.querySelector('.theme-toggle');
    if (!toggleBtn) return;

    // Відновлення теми з localStorage
    const savedTheme = localStorage.getItem('siteTheme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = current === 'light' ? 'dark' : 'light';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('siteTheme', newTheme);
    });
}

// ====================== КНОПКА "ВГОРУ" ======================
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ====================== РІК У ФУТЕРІ ======================
function initFooterYear() {
    const yearEl = document.querySelector('.current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// ====================== ФІЛЬТРАЦІЯ ТАБЛИЦІ (для index.html) ======================
function initTableFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const rows = document.querySelectorAll('table tbody tr');

    if (!filterBtns.length || !rows.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            rows.forEach(row => {
                const text = row.cells[0]?.textContent.toLowerCase() || '';
                if (filter === 'all') {
                    row.style.display = '';
                } else if (filter === 'landing' && text.includes('landing')) {
                    row.style.display = '';
                } else if (filter === 'corporate' && text.includes('корпоратив')) {
                    row.style.display = '';
                } else if (filter === 'consult' && text.includes('консультац')) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });
}