// --- ЛОГИКА МЕНЮ ПУСК ---
const startBtn = document.getElementById('startBtn');
const startMenu = document.getElementById('startMenu');

startBtn.addEventListener('click', () => {
    startMenu.classList.toggle('open'); // Переключает класс 'open' (открыть/закрыть)
});

// Закрывать Пуск при клике на рабочий стол
document.querySelector('.desktop').addEventListener('click', () => {
    if (startMenu.classList.contains('open')) {
        startMenu.classList.remove('open');
    }
});


// --- ЛОГИКА ПЕРЕМЕЩЕНИЯ ОКОН (Drag and Drop) ---
// Функция, которая делает элемент перетаскиваемым
function makeResizableDiv(divId) {
    const element = document.getElementById(divId);
    const header = document.getElementById(divId + "header");
    
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    
    // Если есть заголовок, таскаем за него. Если нет - за все окно.
    if (header) {
        header.onmousedown = dragMouseDown;
    } else {
        element.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // Получаем позицию курсора мыши при нажатии
        pos3 = e.clientX;
        pos4 = e.clientY;
        
        // При клике поднимаем окно на передний план (z-index)
        bringToFront(element);

        document.onmouseup = closeDragElement;
        // Вызываем функцию при каждом движении мыши
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // Вычисляем новую позицию курсора
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // Устанавливаем новую позицию элемента
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        // Остановка перемещения при отпускании кнопки мыши
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

// Вспомогательная функция, чтобы окно всегда было сверху при клике
function bringToFront(element) {
    const allWindows = document.querySelectorAll('.window');
    allWindows.forEach(win => win.style.zIndex = 10); // Все окна на задний план
    element.style.zIndex = 100; // Выбранное окно на передний
}

// Делаем наше первое окно перетаскиваемым
makeResizableDiv("window1");


// --- ЛОГИКА КНОПОК ОКНА (Закрытие) ---
const closeBtn = document.querySelector('#window1 .close');
const window1 = document.getElementById('window1');

closeBtn.addEventListener('click', () => {
    window1.style.display = 'none'; // Просто скрываем окно
});

// (Опционально) Иконка Проводника на панели задач возвращает окно
document.querySelector('.taskbar-icons .task-icon:nth-child(2)').addEventListener('click', () => {
   window1.style.display = 'flex';
   bringToFront(window1);
});