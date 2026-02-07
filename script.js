function checkEvenOdd() {
    const num = document.getElementById('evenOddInput').value;
    const output = document.getElementById('evenOddOutput');

    if(num === "") {
        output.textContent = "Please enter a number!";
        return;
    }

    if(num % 2 === 0) {
        output.textContent = num + " is Even.";
    } else {
        output.textContent = num + " is Odd.";
    }
}

// Q2: Simple Calculator
function calculator() {
    const num1 = Number(document.getElementById('num1').value);
    const num2 = Number(document.getElementById('num2').value);
    const operator = document.getElementById('operator').value;
    const output = document.getElementById('calcOutput');
    let result;

    switch(operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if(num2 === 0) {
                output.textContent = "Division by zero is not allowed!";
                return;
            }
            result = num1 / num2;
            break;
        default:
            output.textContent = "Invalid operator!";
            return;
    }
    output.textContent = `Result: ${num1} ${operator} ${num2} = ${result}`;
}

// Q3: Palindrome Checker
function checkPalindrome() {
    const word = document.getElementById('palindromeInput').value.toLowerCase();
    const output = document.getElementById('palindromeOutput');
    const reversed = word.split('').reverse().join('');

    if(word === "") {
        output.textContent = "Please enter a word!";
        return;
    }

    if(word === reversed) {
        output.textContent = `"${word}" is a Palindrome!`;
    } else {
        output.textContent = `"${word}" is NOT a Palindrome.`;
    }
}

// Q4: Guess the Number Game
const randomNumber = Math.floor(Math.random() * 10) + 1; // Random number 1-10

function guessNumber() {
    const guess = Number(document.getElementById('guessInput').value);
    const output = document.getElementById('guessOutput');

    if(guess === "") {
        output.textContent = "Please enter a number!";
        return;
    }

    if(guess === randomNumber) {
        output.textContent = `🎉 Correct! The number was ${randomNumber}.`;
    } else if(guess < randomNumber) {
        output.textContent = "Too Low! Try again.";
    } else {
        output.textContent = "Too High! Try again.";
    }
}