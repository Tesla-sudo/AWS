// DOM Elements
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultDisplay = document.getElementById('result');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const historyList = document.getElementById('history');

// Initialize with default values
let calculationHistory = ['15 + 25 = 40'];

// Function to calculate sum
function calculateSum() {
    // Get values from inputs
    const num1 = parseFloat(num1Input.value) || 0;
    const num2 = parseFloat(num2Input.value) || 0;

    // Calculate sum
    const sum = num1 + num2;

    // Display result with formatting
    resultDisplay.textContent = sum.toLocaleString();

    // Add to history if it's a new calculation
    const calculationString = `${num1} + ${num2} = ${sum}`;

    // Check if this calculation is already in history
    if (!calculationHistory.includes(calculationString)) {
        calculationHistory.unshift(calculationString);
        updateHistoryDisplay();
    }

    // Visual feedback
    resultDisplay.style.animation = 'none';
    setTimeout(() => {
        resultDisplay.style.animation = 'pulse 0.5s';
    }, 10);

    // Log to console
    console.log(`Calculation: ${num1} + ${num2} = ${sum}`);
}

// Function to update history display
function updateHistoryDisplay() {
    // Keep only last 5 calculations
    if (calculationHistory.length > 5) {
        calculationHistory = calculationHistory.slice(0, 5);
    }

    // Clear current history display
    historyList.innerHTML = '';

    // Add each calculation to history display
    calculationHistory.forEach(calculation => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.textContent = calculation;
        historyList.appendChild(historyItem);
    });
}

// Function to reset calculator
function resetCalculator() {
    num1Input.value = '';
    num2Input.value = '';
    resultDisplay.textContent = '0';
    calculationHistory = [];
    updateHistoryDisplay();

    // Visual feedback
    resultDisplay.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';

    // Focus on first input
    num1Input.focus();

    console.log('Calculator reset');
}

// Function to validate input
function validateInput(input) {
    // Remove any non-numeric characters except minus sign and decimal point
    input.value = input.value.replace(/[^0-9.-]/g, '');

    // Ensure only one decimal point
    if ((input.value.match(/\./g) || []).length > 1) {
        input.value = input.value.slice(0, -1);
    }

    // Ensure minus sign is only at the beginning
    if (input.value.includes('-') && input.value.indexOf('-') > 0) {
        input.value = input.value.replace(/-/g, '');
    }

    // Calculate sum automatically when inputs change
    if (num1Input.value !== '' || num2Input.value !== '') {
        calculateSum();
    }
}

// Function to change result color based on value
function updateResultColor() {
    const result = parseFloat(resultDisplay.textContent.replace(/,/g, '')) || 0;

    if (result > 1000) {
        resultDisplay.style.background = 'linear-gradient(135deg, #ff6b6b 0%, #c92a2a 100%)';
    } else if (result > 100) {
        resultDisplay.style.background = 'linear-gradient(135deg, #ffa726 0%, #f57c00 100%)';
    } else if (result > 0) {
        resultDisplay.style.background = 'linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%)';
    } else if (result < 0) {
        resultDisplay.style.background = 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)';
    } else {
        resultDisplay.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    }
}

// Event Listeners
calculateBtn.addEventListener('click', calculateSum);

resetBtn.addEventListener('click', resetCalculator);

num1Input.addEventListener('input', () => {
    validateInput(num1Input);
    updateResultColor();
});

num2Input.addEventListener('input', () => {
    validateInput(num2Input);
    updateResultColor();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Enter key calculates
    if (e.key === 'Enter') {
        calculateSum();
    }

    // Escape key resets
    if (e.key === 'Escape') {
        resetCalculator();
    }

    // Focus on next input when Tab is pressed
    if (e.key === 'Tab' && !e.shiftKey) {
        if (document.activeElement === num1Input) {
            e.preventDefault();
            num2Input.focus();
        }
    }
});

// Add animation for result display
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Initialize the calculator
updateHistoryDisplay();
updateResultColor();

// Add some sample calculations to history
calculationHistory = [
    '15 + 25 = 40',
    '100 + 200 = 300',
    '-10 + 30 = 20',
    '3.14 + 2.86 = 6',
    '0 + 0 = 0'
];
updateHistoryDisplay();

// Tooltip for inputs
num1Input.title = "Enter the first number (can be decimal or negative)";
num2Input.title = "Enter the second number (can be decimal or negative)";