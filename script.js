let currentOperand = '';
let previousOperand = '';
let operation = undefined;
let history = [];

const currentText = document.getElementById('current-operand');
const previousText = document.getElementById('previous-operand');
const historyList = document.getElementById('history-list');

function appendNumber(num) {
    if (num === '.' && currentOperand.includes('.')) return;
    if (currentOperand === '0') currentOperand = num; 
    else currentOperand = currentOperand.toString() + num.toString();
    updateDisplay();
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') compute();
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
    updateDisplay();
}

function specialOperation(type) {
    if (currentOperand === '') return;
    let result;
    const current = parseFloat(currentOperand);
    
    if (type === 'sqrt') result = Math.sqrt(current);
    if (type === 'percent') result = current / 100;
    
    addToHistory(`${type}(${current}) = ${result}`);
    currentOperand = result.toString();
    updateDisplay();
}

function compute() {
    let result;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '×': result = prev * current; break;
        case '÷': result = current === 0 ? "Error" : prev / current; break;
        default: return;
    }

    addToHistory(`${prev} ${operation} ${current} = ${result}`);
    currentOperand = result;
    operation = undefined;
    previousOperand = '';
    updateDisplay();
}

function addToHistory(entry) {
    history.unshift(entry); 
    if (history.length > 10) history.pop(); 
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = history
        .map(item => `<li>${item}</li>`)
        .join('');
}
function clearHistory() {
    history = [];
    historyList.innerHTML = '';
    const placeholder = document.createElement('li');
    placeholder.style.color = '#555';
    placeholder.innerText = 'History cleared';
    historyList.appendChild(placeholder);
    setTimeout(() => {
        if (history.length === 0) historyList.innerHTML = '';
    }, 2000);
}

function clearDisplay() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}

function updateDisplay() {
    currentText.innerText = currentOperand;
    previousText.innerText = operation ? `${previousOperand} ${operation}` : '';
}

window.addEventListener('keydown', e => {
    if (e.key === 'p') specialOperation('percent');
    if (e.key === 's') specialOperation('sqrt');
    
});