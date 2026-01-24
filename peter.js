function calculate(num1, num2, operation) {
    switch (operation) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            return num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
        default:
            return "Invalid operation";
    }
}

// Example usage:
console.log(calculate(10, 5, '+'));  // 15
console.log(calculate(10, 5, '-'));  // 5
console.log(calculate(10, 5, '*'));  // 50
console.log(calculate(10, 5, '/'));  // 2
console.log(calculate(10, 0, '/'));  // "Cannot divide by zero"