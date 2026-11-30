/*1. Personalized Greeting Easy
Ask user for their name and age, then display a personalized message using console.log()
Concepts: prompt() · variables · arithmetic operators · string concatenation · console.log()

#answr1:
var userName = prompt("Enter your name:");
var age = Number(prompt("Enter your age:"));
var birthYear = 2026 - age;

console.log(
  "Hello " + userName + " You are " + age + " years old and you were born around " + birthYear
);*/
/*---------------------------------------------------------------------------------*/

/*2. Currency Converter Easy
Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95
Concepts: prompt() · Number() · arithmetic operators · variables · string formatting


#answr2:

var egp = Number(window.prompt("Enter amount in EGP:"));

var usd = (egp / 47.22).toFixed(2);
var eur = (egp / 54.35).toFixed(2);
var gbp = (egp / 61.95).toFixed(2);

console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");*/
/*---------------------------------------------------------------------------------*/

/*3. Even or Odd Checker Easy
Get a number from user, check if it's even or odd, display result
Concepts: prompt() · Number() · modulus operator · if-else · string concatenation

#answr3:
var num = Number(window.prompt("Enter a number:"));

if (num % 2 === 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}*/

/*---------------------------------------------------------------------------------*/

/*Declare a variable hour and assign it a number between 0 and 23. Use an if-else if-else statement to log "Good morning!" (0-11), "Good
afternoon!" (12-17), or "Good evening!" (18-23)
Concepts: variables · if-else statements · comparison operators · console.log()



#answr4:

var hour = Number(window.prompt("Enter the hour (0-23):"));

if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
  console.log("Good evening!");
} else {
  console.log("Invalid hour");
}*/

/*---------------------------------------------------------------------------------*/

/*5. Average Score Calculator Easy
Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)
Concepts: prompt() · Number() · arithmetic operators · comparison · if statement


#answr5:

var score1 = Number(window.prompt("Enter first score:"));
var score2 = Number(window.prompt("Enter second score:"));
var score3 = Number(window.prompt("Enter third score:"));

var average = (score1 + score2 + score3) / 3;
var status;

if (average >= 50) {
  status = "Pass";
} else {
  status = "Fail";
}

console.log("Average: " + average.toFixed(2) + ", Status: " + status);*/

/*---------------------------------------------------------------------------------*/

/*



6. Simple Calculator Easy
Get two numbers and an operator (+,-,*,/), perform calculation and display result
Concepts: prompt() · Number() · switch statement · arithmetic operators · string formatting

#answr6:
var num1 = Number(window.prompt("Enter first number:"));
var operator = window.prompt("Enter operator (+, -, *, /):");
var num2 = Number(window.prompt("Enter second number:"));
var result;

switch (operator) {
  case "+":
    result = num1 + num2;
    console.log(num1 + " + " + num2 + " = " + result);
    break;
  case "-":
    result = num1 - num2;
    console.log(num1 + " - " + num2 + " = " + result);
    break;
  case "*":
    result = num1 * num2;
    console.log(num1 + " * " + num2 + " = " + result);
    break;
  case "/":
    result = num1 / num2;
    console.log(num1 + " / " + num2 + " = " + result);
    break;
  default:
    console.log("Invalid operator");
}*/

/*---------------------------------------------------------------------------------*/

/*7. Multiplication Table Easy
Get a number, print its multiplication table from 1 to 10 with formatting
Concepts: prompt() · Number() · for loop · arithmetic operators · string formatting


#answr7:

var num = Number(window.prompt("Enter a number:"));

for (var i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + num * i);
}*/

/*---------------------------------------------------------------------------------*/

/*8. Even Numbers Printer Easy
Use a for loop to print even numbers from 2 to 10
Concepts: for loop · arithmetic operators · console.log()

#answr8:

var output = "";

for (var i = 2; i <= 10; i += 2) {
  output += i;
}

console.log(output);*/

/*---------------------------------------------------------------------------------*/

/*9. Factorial Calculator Easy
Use a for loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps
Concepts: for loop · variables · arithmetic operators · accumulator pattern


#answr9:

var factorial = 1;

for (var i = 5; i >= 1; i--) {
  factorial *= i;
}

console.log(factorial);*/

/*10. Smallest Integer Finder Easy
Use a while loop to find the smallest integer n such that n * n is greater than 50. Log n
Concepts: while loop · arithmetic operators · comparison operators · increment

#answr10:
var n = 1;

while (n * n <= 50) {
  n++;
}

console.log(n);*/

/*---------------------------------------------------------------------------------*/

/*11. Value Swapper Intermediate
Get two numbers from user, swap their values without using a third variable, display them after swapping
Concepts: prompt() · Number() · arithmetic operators · console.log() · variable reassignment


var num1 = Number(window.prompt("Enter first number:"));
var num2 = Number(window.prompt("Enter second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);*/

/*---------------------------------------------------------------------------------*/

/*12. Movie Access Checker Easy
Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)
Concepts: prompt() · Number() · Boolean() · logical operators (||) · comparison · if statement

#answr12:
var age = Number(window.prompt("Enter your age:"));
var ticketInput = window.prompt("Do you have a ticket? (yes/no):");
var hasTicket = Boolean(ticketInput === "yes");

var canEnter = age >= 18 || hasTicket;

console.log("Access granted: " + canEnter);*/

/*---------------------------------------------------------------------------------*/

/*13. Largest Number Finder Easy
Get three numbers, find and display the largest using nested if statements
Concepts: prompt() · Number() · comparison operators · nested if-else statements


#answr13:

var a = Number(window.prompt("Enter first number:"));
var b = Number(window.prompt("Enter second number:"));
var c = Number(window.prompt("Enter third number:"));
var largest;

if (a >= b) {
  if (a >= c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b >= c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log("Largest number is: " + largest);*/

/*---------------------------------------------------------------------------------*/

/*14. Salary Calculator Easy
Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)
Concepts: prompt() · Number() · if-else · arithmetic operators · multiple calculations


#answr14:

var hours = Number(window.prompt("Enter hours worked:"));
var rate = Number(window.prompt("Enter hourly rate:"));
var regularPay, overtimePay, totalPay;

if (hours > 40) {
  regularPay = 40 * rate;
  overtimePay = (hours - 40) * (rate * 1.5);
} else {
  regularPay = hours * rate;
  overtimePay = 0;
}

totalPay = regularPay + overtimePay;

console.log(
  "Regular: $" + regularPay + ", Overtime: $" + overtimePay + ", Total: $" + totalPay
);*/
/*---------------------------------------------------------------------------------*/

/*15. BMI Calculator Easy
BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-
29.9), Obese(30+)
Concepts: prompt() · Number() · division · arithmetic · if-else ladder · formatting

#answr15:

var weight = Number(window.prompt("Enter weight in kg:"));
var height = Number(window.prompt("Enter height in meters:"));

var bmi = weight / (height * height);
var category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi <= 24.9) {
  category = "Normal weight";
} else if (bmi <= 29.9) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);*/

/*---------------------------------------------------------------------------------*/

/*16. Shopping Cart Total Intermediate
Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price
Concepts: prompt() · Number() · arithmetic · if statement · multiple calculations

#answr16:

var amount = Number(window.prompt("Enter purchase amount:"));
var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
  discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log(
  "Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice
);*/

/*---------------------------------------------------------------------------------*/

/*17. ATM Simulator Easy
Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it
Concepts: prompt() · Number() · switch statement · arithmetic operators · variables

#answr17:
var currentBalance = 500;
var operation = window.prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
var amount;

switch (operation) {
  case "1":
    console.log("Your balance is: $" + currentBalance);
    break;
  case "2":
    amount = Number(window.prompt("Enter amount to withdraw:"));
    currentBalance -= amount;
    console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
    break;
  case "3":
    amount = Number(window.prompt("Enter amount to deposit:"));
    currentBalance += amount;
    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}*/

/*---------------------------------------------------------------------------------*/

/*18. FizzBuzz Easy
Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'
Concepts: for loop · modulus operator · if-else statements · string concatenation · console.log()

#answr18:
var output = "";

for (var i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    output += "FizzBuzz ";
  } else if (i % 3 === 0) {
    output += "Fizz ";
  } else if (i % 5 === 0) {
    output += "Buzz ";
  } else {
    output += i + " ";
  }
}

console.log(output.trim());*/

/*---------------------------------------------------------------------------------*/

/*19. Star Pattern Printer Hard
The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the
number of stars per line increases incrementally, forming a triangular structure.
Concepts: prompt() · Number() · nested for loops · string concatenation · pattern logic

#answr19:

var rows = Number(window.prompt("Enter number of rows:"));

for (var i = 1; i <= rows; i++) {
  var stars = "";
  for (var j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
}*/

/*---------------------------------------------------------------------------------*/

/*20. Sum of Digits Medium
Get a number from the user and add up all of its digits.
Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.
Concepts: prompt() ∙ strings ∙ Number() ∙ for loop ∙ arithmetic operators ∙ console.log()

#answr20:

var numStr = window.prompt("Enter a number:");
var sum = 0;

for (var i = 0; i < numStr.length; i++) {
  sum += Number(numStr[i]);
}

console.log("Sum of digits: " + sum);*/

/*---------------------------------------------------------------------------------*/
