import './styles.css';

document.addEventListener("DOMContentLoaded", () => {
    // 1. Добавление в избранное по кнопке.
    const favorite_btn = document.getElementById('favorite-btn');
    const is_favorite  = false; // В реальности бы загружалась информация [добавлен ли товар в избранное?].

    if (is_favorite) favorite_btn.classList.add('is-favorite');

    favorite_btn.addEventListener('click', () => {
        favorite_btn.classList.toggle('is-favorite');
    });


    // 2. Открытие/закрытие меню на мобильном экране.
    const my_nav    = document.getElementById('my-nav');
    const nav_open  = document.getElementById('nav-open');
    const nav_close = document.getElementById('nav-close');
    const bg_nav    = document.getElementById('bg-nav');
    nav_open.addEventListener('click', () => {
        if (my_nav.classList.contains('hidden')) {
            nav_close.classList.remove('hidden');
            bg_nav.classList.remove('hidden');
            my_nav.classList.remove('hidden');
            my_nav.classList.add('flex');
        }
    });
    nav_close.addEventListener('click', () => {
        if (my_nav.classList.contains('flex')) {
            nav_close.classList.add('hidden');
            bg_nav.classList.add('hidden');
            my_nav.classList.add('hidden');
            my_nav.classList.remove('flex');
        }
    });
});