// Инициализация Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand();

// Конфигурация
const DRYING_RATIO = 0.38; // Коэффициент усушки
const RECIPES_COUNT = 16;

// Состояние приложения
let state = {
    currentRecipe: null,
    calcType: null, // 'raw' или 'dry'
    rawMeat: null,
    dryMeat: null
};

// Граммовки на 1 кг сырого мяса
const INGREDIENTS_PER_KG = {
    'Соль': 10,
    'Соль нитритная': 10,
    'Перец': 20
};

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    createRecipeButtons();
    showMainMenu();
});

// Создание кнопок рецептов
function createRecipeButtons() {
    const container = document.getElementById('recipe-buttons');
    container.innerHTML = '';
    
    for (let i = 1; i <= RECIPES_COUNT; i++) {
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.textContent = `Рецепт ${i}`;
        btn.onclick = () => selectRecipe(i);
        container.appendChild(btn);
    }
}

// Показать главное меню
function showMainMenu() {
    hideAllScreens();
    document.getElementById('main-menu').classList.remove('hidden');
    state.currentRecipe = null;
    state.calcType = null;
}

// Выбрать рецепт
function selectRecipe(recipeNum) {
    state.currentRecipe = recipeNum;
    hideAllScreens();
    document.getElementById('calculation-type').classList.remove('hidden');
    document.getElementById('selected-recipe-title').textContent = `Рецепт ${recipeNum}`;
}

// Показать экран выбора типа расчета
function showCalculationType() {
    hideAllScreens();
    document.getElementById('calculation-type').classList.remove('hidden');
}

// Выбрать тип расчета
function selectCalcType(type) {
    state.calcType = type;
    hideAllScreens();
    document.getElementById('input-screen').classList.remove('hidden');
    
    const label = document.getElementById('input-label');
    const input = document.getElementById('meat-input');
    
    if (type === 'raw') {
        label.textContent = 'Введите количество сырого мяса (кг):';
    } else {
        label.textContent = 'Введите ожидаемое количество сушеного мяса (кг):';
    }
    
    input.value = '';
    input.focus();
}

// Показать экран ввода
function showInputScreen() {
    hideAllScreens();
    document.getElementById('input-screen').classList.remove('hidden');
}

// Расчет
function calculate() {
    const input = parseFloat(document.getElementById('meat-input').value);
    
    if (!input || input <= 0) {
        tg.showAlert('Пожалуйста, введите корректное число больше 0');
        return;
    }
    
    if (state.calcType === 'raw') {
        state.rawMeat = input;
        state.dryMeat = input * DRYING_RATIO;
    } else {
        state.dryMeat = input;
        state.rawMeat = input / DRYING_RATIO;
    }
    
    showResults();
}

// Показать результаты
function showResults() {
    hideAllScreens();
    document.getElementById('results').classList.remove('hidden');
    
    document.getElementById('raw-result').textContent = state.rawMeat.toFixed(3);
    document.getElementById('dry-result').textContent = state.dryMeat.toFixed(3);
}

// Показать ингредиенты
function showIngredients() {
    hideAllScreens();
    document.getElementById('ingredients').classList.remove('hidden');
    
    document.getElementById('ingredient-base').textContent = state.rawMeat.toFixed(3);
    
    const list = document.getElementById('ingredients-list');
    list.innerHTML = '';
    
    for (const [name, perKg] of Object.entries(INGREDIENTS_PER_KG)) {
        const amount = (perKg * state.rawMeat).toFixed(2);
        const item = document.createElement('div');
        item.className = 'ingredient-item';
        item.innerHTML = `<strong>${name}:</strong> ${amount} грамм`;
        list.appendChild(item);
    }
}

// Вспомогательная функция для скрытия всех экранов
function hideAllScreens() {
    document.getElementById('main-menu').classList.add('hidden');
    document.getElementById('calculation-type').classList.add('hidden');
    document.getElementById('input-screen').classList.add('hidden');
    document.getElementById('results').classList.add('hidden');
    document.getElementById('ingredients').classList.add('hidden');
}