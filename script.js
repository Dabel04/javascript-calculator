// 1. Grab the display screen
const display = document.getElementById('display');

// 2. The Helper Functions
function clearDisplay() {
    display.value = '';
}

function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

function appendCharacter(char) {
    display.value += char;
}
// --- NUMBER 0 ---
// Find the element
const button0 = document.getElementById('btn0');

//a function to add the character to the display
function handleButton0Click() {
    appendCharacter('0');
}
// Attach the listener
button0.addEventListener('click', handleButton0Click);

// --- NUMBER 1 ---
const button1 = document.getElementById('btn1');
function handleButton1Click() {
    appendCharacter('1');
}
button1.addEventListener('click', handleButton1Click);

// --- NUMBER 2 ---
const button2 = document.getElementById('btn2');
function handleButton2Click() {
    appendCharacter('2');
}
button2.addEventListener('click', handleButton2Click);

// --- NUMBER 3 ---
const button3 = document.getElementById('btn3');
function handleButton3Click() {
    appendCharacter('3');
}
button3.addEventListener('click', handleButton3Click);

// --- NUMBER 4 ---
const button4 = document.getElementById('btn4');
function handleButton4Click() {
    appendCharacter('4');
}
button4.addEventListener('click', handleButton4Click);

// --- NUMBER 5 ---
const button5 = document.getElementById('btn5');
function handleButton5Click() {
    appendCharacter('5');
}
button5.addEventListener('click', handleButton5Click);

// --- NUMBER 6 ---
const button6 = document.getElementById('btn6');
function handleButton6Click() {
    appendCharacter('6');
}
button6.addEventListener('click', handleButton6Click);

// --- NUMBER 7 ---
const button7 = document.getElementById('btn7');
function handleButton7Click() {
    appendCharacter('7');
}
button7.addEventListener('click', handleButton7Click);

// --- NUMBER 8 ---
const button8 = document.getElementById('btn8');
function handleButton8Click() {
    appendCharacter('8');
}
button8.addEventListener('click', handleButton8Click);

// --- NUMBER 9 ---
const button9 = document.getElementById('btn9');
function handleButton9Click() {
    appendCharacter('9');
}
button9.addEventListener('click', handleButton9Click);


// --- ADDITION ---
const buttonPlus = document.getElementById('btnPlus');
function handlePlusClick() {
    appendCharacter('+');
}
buttonPlus.addEventListener('click', handlePlusClick);

// --- SUBTRACTION ---
const buttonMinus = document.getElementById('btnMinus');
function handleMinusClick() {
    appendCharacter('-');
}
buttonMinus.addEventListener('click', handleMinusClick);

// --- MULTIPLICATION ---
const buttonMultiply = document.getElementById('btnMultiply');
function handleMultiplyClick() {
    appendCharacter('*');
}
buttonMultiply.addEventListener('click', handleMultiplyClick);

// --- DIVISION ---
const buttonDivide = document.getElementById('btnDivide');
function handleDivideClick() {
    appendCharacter('/');
}
buttonDivide.addEventListener('click', handleDivideClick);

// --- DECIMAL DOT ---
const buttonDot = document.getElementById('btnDot');
function handleDotClick() {
    appendCharacter('.');
}
buttonDot.addEventListener('click', handleDotClick);



// --- CLEAR ---
const buttonClear = document.getElementById('btnClear');
// We can use the main clearDisplay function directly here because it requires no parameters
buttonClear.addEventListener('click', clearDisplay);

// --- EQUALS ---
const buttonEquals = document.getElementById('btnEquals');
// We can use the main calculateResult function directly here because it requires no parameters
buttonEquals.addEventListener('click', calculateResult);