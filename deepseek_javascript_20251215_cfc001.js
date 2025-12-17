// ПРОСТОЙ И РАБОЧИЙ СКРИПТ
document.addEventListener('DOMContentLoaded', function() {
    
    // Мобильное меню
    const menuToggle = document.querySelector('.menu-toggle');
    const navDesktop = document.querySelector('.nav-desktop');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            if (navDesktop.style.display === 'flex') {
                navDesktop.style.display = 'none';
            } else {
                navDesktop.style.display = 'flex';
                navDesktop.style.flexDirection = 'column';
                navDesktop.style.position = 'absolute';
                navDesktop.style.top = '80px';
                navDesktop.style.left = '0';
                navDesktop.style.width = '100%';
                navDesktop.style.background = 'white';
                navDesktop.style.padding = '20px';
                navDesktop.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
            }
        });
    }
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // Закрыть меню на мобильных
                if (window.innerWidth <= 768) {
                    navDesktop.style.display = 'none';
                }
            }
        });
    });
    
    // Корзина
    const cartIcon = document.querySelector('.cart-icon');
    const cartCount = document.querySelector('.cart-count');
    let cart = 0;
    
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            alert('В корзине ' + cart + ' товаров');
        });
    }
    
    // Поиск
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            const query = prompt('Что ищем?');
            if (query) {
                alert('Ищем: ' + query);
            }
        });
    }
    
    // Анимация при прокрутке
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Наблюдаем за карточками
    document.querySelectorAll('.category-card, .advantage-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(card);
    });
    
    // Контактные кнопки
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.textContent.includes('Позвонить') || this.href.includes('tel:')) {
                e.preventDefault();
                if (confirm('Позвонить на +7 (495) 123-45-67?')) {
                    window.location.href = 'tel:+74951234567';
                }
            }
        });
    });
    
    console.log('CleanMarket сайт загружен!');
});