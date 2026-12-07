// Функция для загрузки данных с сервера
async function fetchPrices() {
    const statusEl = document.getElementById('loadStatus');
    const tbody = document.querySelector('.price-table tbody');

    if (!tbody) return; // Если таблицы нет, выходим

    try {
        // Асинхронный запрос (GET)
        const response = await fetch('http://localhost:3000/prices');
        
        // Обработка ошибок сервера (например, 404 или 500)
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const result = await response.json();
        const pricesData = result.data; // Достаем массив из нашего JSON

        // Очищаем таблицу перед заполнением
        tbody.innerHTML = '';

        // Заполняем таблицу данными
        pricesData.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="left">${item.duration}</td>
                <td class="center">${item.painting} ₽</td>
                <td class="center">${item.graphics} ₽</td>
                <td class="center">${item.photo} ₽</td>
            `;
            tbody.appendChild(tr);
        });

        // Показываем время последнего обновления
        const now = new Date().toLocaleTimeString('ru-RU');
        statusEl.textContent = `Данные успешно загружены с сервера. Обновлено в ${now}. (Следующее обновление через 5 минут)`;
        statusEl.style.color = 'var(--color-success)';

    } catch (error) {
        // ОБЯЗАТЕЛЬНАЯ обработка ошибок
        console.error('Ошибка при получении данных:', error);
        statusEl.textContent = 'Ошибка загрузки данных. Убедитесь, что сервер (localhost:3000) запущен.';
        statusEl.style.color = 'var(--color-error)';
    }
}

// Запускаем загрузку сразу при открытии страницы
document.addEventListener('DOMContentLoaded', () => {
    fetchPrices();

    // И запускаем периодическое обновление (раз в 5 минут = 300 000 миллисекунд)
    // Для теста  10000 (10 секунд), чтобы проверить, что оно работает
    setInterval(fetchPrices, 1 * 10 * 1000); 
});