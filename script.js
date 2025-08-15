// Находим элементы в DOM
const counterElement = document.getElementById('counter');
const button = document.getElementById('clickBtn');

// Начальное значение счётчика
let count = 0;

// Обработчик клика
button.addEventListener('click', () => {
    // Увеличиваем счётчик
    count++;
    counterElement.textContent = count;

    // Добавляем класс для анимации
    button.classList.add('jump');

    // Убираем класс через 100мс, чтобы анимация могла повторяться
    setTimeout(() => {
        button.classList.remove('jump');
    }, 100);
});