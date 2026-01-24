// Function to check if a single number is prime
function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    
    // Check divisibility from 5 to square root of num
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

// Test the function
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false
console.log(isPrime(17)); // true