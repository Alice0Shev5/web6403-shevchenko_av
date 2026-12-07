// ==========================================
// 1. ЖИВАЯ ВАЛИДАЦИЯ ФОРМЫ (Событийная модель)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('rentForm');
    if (!form) return; // Если мы не на странице контактов, выходим

    const nameInput = form.querySelector('[name="name"]');
    const emailInput = form.querySelector('[name="email"]');
    const phoneInput = form.querySelector('[name="phone"]');

    // Функция для вывода подсказок
    function showHint(input, message, isValid) {
        let hint = input.nextElementSibling;
        if (!hint || !hint.classList.contains('hint')) {
            hint = document.createElement('span');
            hint.className = 'hint';
            input.parentNode.appendChild(hint);
        }
        hint.textContent = message;
        hint.style.color = isValid ? 'var(--color-success)' : 'var(--color-error)';
        hint.style.fontSize = '13px';
        hint.style.marginTop = '4px';
        hint.style.display = 'block';
    }

    // Проверка имени (событие input - срабатывает при каждом нажатии клавиши)
    nameInput.addEventListener('input', () => {
        if (nameInput.value.length < 2) {
            showHint(nameInput, 'Имя должно быть не менее 2 символов', false);
        } else {
            showHint(nameInput, 'Отлично!', true);
        }
    });

    // Проверка Email
    emailInput.addEventListener('input', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            showHint(emailInput, 'Введите корректный email (пример: mail@mail.ru)', false);
        } else {
            showHint(emailInput, 'Email корректный', true);
        }
    });

    // Проверка телефона
    phoneInput.addEventListener('input', () => {
        const phoneRegex = /^\+?[0-9\s\-()]{10,18}$/;
        if (!phoneRegex.test(phoneInput.value)) {
            showHint(phoneInput, 'Введите корректный номер телефона', false);
        } else {
            showHint(phoneInput, 'Телефон корректный', true);
        }
    });

    // ==========================================
    // 2. ОТПРАВКА ФОРМЫ (POST-запрос)
    // ==========================================
    form.addEventListener('submit', async (event) => {
        event.preventDefault(); // Отменяем стандартную перезагрузку страницы
        
        const statusEl = document.getElementById('formStatus');
        
        // Собираем данные
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Блокируем кнопку, пока идет запрос
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';
        statusEl.textContent = '';

        try {
            // Делаем POST-запрос на наш mock-сервер
            const response = await fetch('http://localhost:3000/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) throw new Error('Ошибка сервера');

            const result = await response.json();
            
            // Выводим успех
            statusEl.textContent = result.message || 'Заявка успешно отправлена!';
            statusEl.style.color = 'var(--color-success)';
            form.reset(); // Очищаем форму
            
            // Очищаем подсказки валидации
            document.querySelectorAll('.hint').forEach(h => h.remove());

        } catch (error) {
            // Обработка ошибок при отправке
            statusEl.textContent = 'Ошибка отправки! Проверьте, запущен ли сервер.';
            statusEl.style.color = 'var(--color-error)';
            console.error(error);
        } finally {
            // Возвращаем кнопку в исходное состояние
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить заявку';
        }
    });
});