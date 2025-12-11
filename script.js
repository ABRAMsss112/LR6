// --- ФУНКЦІЇ ЛОАДЕРА (ТАБИ) ---

/**
 * Перемикає відображення вкладок.
 * @param {Event} evt - Подія кліку.
 * @param {string} tabName - ID вкладки, яку потрібно показати.
 */
function openTab(evt, tabName) {
    let i, tabcontent, tablinks;

    // Сховати весь контент вкладок
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove('active');
    }

    // Видалити клас 'active' з усіх кнопок
    tablinks = document.getElementsByClassName("tab-button");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove('active');
    }

    // Показати поточну вкладку та додати клас 'active' до кнопки
    document.getElementById(tabName).classList.add('active');
    evt.currentTarget.classList.add('active');

    // Оновити CSS при перемиканні
    if (tabName === 'borderRadius') {
        updateBorderRadius();
    } else if (tabName === 'boxShadow') {
        updateBoxShadow();
    } else if (tabName === 'flexBasis') {
        updateFlexBasis();
    }
}

// ------------------------------------------------------------------
// --- ГЕНЕРАТОР: border-radius ---

const borderElements = {
    // Range inputs
    tlRange: document.getElementById('tlRadiusRange'),
    trRange: document.getElementById('trRadiusRange'),
    brRange: document.getElementById('brRadiusRange'),
    blRange: document.getElementById('blRadiusRange'),
    // Number inputs
    tlNumber: document.getElementById('tlRadiusNumber'),
    trNumber: document.getElementById('trRadiusNumber'),
    brNumber: document.getElementById('brRadiusNumber'),
    blNumber: document.getElementById('blRadiusNumber'),
    // Output
    preview: document.getElementById('borderRadiusPreview'),
    code: document.getElementById('borderRadiusCode')
};

/**
 * Оновлює попередній перегляд та код для border-radius.
 */
function updateBorderRadius() {
    const tl = borderElements.tlNumber.value;
    const tr = borderElements.trNumber.value;
    const br = borderElements.brNumber.value;
    const bl = borderElements.blNumber.value;

    const cssValue = `${tl}px ${tr}px ${br}px ${bl}px`;
    
    // Оновлення попереднього перегляду
    borderElements.preview.style.borderRadius = cssValue;
    
    // Оновлення коду
    borderElements.code.value = 
        `border-radius: ${cssValue}; \n` +
        `-webkit-border-radius: ${cssValue};`; 
}

// Додаємо слухачі подій для всіх полів вводу border-radius
Object.values(borderElements).forEach(el => {
    if (el.type === 'range' || el.type === 'number') {
        el.addEventListener('input', function() {
            // Синхронізація Range та Number
            if (this.type === 'range') {
                const numberInput = document.getElementById(this.id.replace('Range', 'Number'));
                numberInput.value = this.value;
            } else { // type === 'number'
                const rangeInput = document.getElementById(this.id.replace('Number', 'Range'));
                rangeInput.value = this.value;
            }
            updateBorderRadius();
        });
    }
});

// ------------------------------------------------------------------
// --- ГЕНЕРАТОР: box-shadow ---

const shadowElements = {
    xRange: document.getElementById('xShadowRange'),
    yRange: document.getElementById('yShadowRange'),
    blurRange: document.getElementById('blurShadowRange'),
    xNumber: document.getElementById('xShadowNumber'),
    yNumber: document.getElementById('yShadowNumber'),
    blurNumber: document.getElementById('blurShadowNumber'),
    color: document.getElementById('colorShadow'),
    preview: document.getElementById('boxShadowPreview'),
    code: document.getElementById('boxShadowCode')
};

/**
 * Оновлює попередній перегляд та код для box-shadow.
 */
function updateBoxShadow() {
    const x = shadowElements.xNumber.value;
    const y = shadowElements.yNumber.value;
    const blur = shadowElements.blurNumber.value;
    const color = shadowElements.color.value;

    const cssValue = `${x}px ${y}px ${blur}px ${color}`;
    
    // Оновлення попереднього перегляду
    shadowElements.preview.style.boxShadow = cssValue;
    
    // Оновлення коду
    shadowElements.code.value = 
        `box-shadow: ${cssValue}; \n` +
        `-webkit-box-shadow: ${cssValue};`; 
}

// Додаємо слухачі подій для всіх полів вводу box-shadow
Object.values(shadowElements).forEach(el => {
    if (el.type === 'range' || el.type === 'number') {
        el.addEventListener('input', function() {
            // Синхронізація Range та Number
            if (this.type === 'range') {
                const numberInput = document.getElementById(this.id.replace('Range', 'Number'));
                numberInput.value = this.value;
            } else { // type === 'number'
                const rangeInput = document.getElementById(this.id.replace('Number', 'Range'));
                rangeInput.value = this.value;
            }
            updateBoxShadow();
        });
    } else if (el.type === 'color') {
        el.addEventListener('input', updateBoxShadow);
    }
});


// ------------------------------------------------------------------
// --- ГЕНЕРАТОР: flex-basis ---

const flexElements = {
    range: document.getElementById('flexBasisRange'),
    number: document.getElementById('flexBasisNumber'),
    preview: document.getElementById('flexBasisItem'),
    code: document.getElementById('flexBasisCode')
};

/**
 * Оновлює попередній перегляд та код для flex-basis.
 */
function updateFlexBasis() {
    const basis = flexElements.number.value;

    const cssValue = `${basis}px`;
    
    // Оновлення попереднього перегляду
    flexElements.preview.style.flexBasis = cssValue;
    
    // Оновлення коду
    flexElements.code.value = `flex-basis: ${cssValue};`; 
}

// Додаємо слухачі подій для flex-basis
flexElements.range.addEventListener('input', function() {
    flexElements.number.value = this.value;
    updateFlexBasis();
});

flexElements.number.addEventListener('input', function() {
    flexElements.range.value = this.value;
    updateFlexBasis();
});


// ------------------------------------------------------------------
// --- ІНІЦІАЛІЗАЦІЯ ---

document.addEventListener('DOMContentLoaded', () => {
    // Встановити початкові значення при завантаженні сторінки
    updateBorderRadius(); 
    updateBoxShadow(); 
    updateFlexBasis();
    
    // Забезпечити, що перша вкладка активна
    document.getElementById('borderRadius').classList.add('active');
});