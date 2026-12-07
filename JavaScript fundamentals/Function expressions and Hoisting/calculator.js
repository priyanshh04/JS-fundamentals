// STEP 1 - Function Declarations
function step1() {
    console.log("\nSTEP 1 - Function Declarations");

    let r1 = add(10, 20);
    let r2 = subtract(20, 10);
    let r3 = multiply(10, 20);
    let r4 = divide(20, 10);

    console.log("Addition:", r1);
    console.log("Subtraction:", r2);
    console.log("Multiplication:", r3);
    console.log("Division:", r4);

    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    function divide(a, b) {
        return a / b;
    }
}

step1();


// STEP 2 - Function Expressions
function step2() {
    console.log("\nSTEP 2 - Function Expressions");

    // Uncomment individually to observe ReferenceError

    // console.log(add(10, 20));
    // console.log(subtract(20, 10));
    // console.log(multiply(10, 20));
    // console.log(divide(20, 10));

    const add = function(a, b) {
        return a + b;
    };

    const subtract = function(a, b) {
        return a - b;
    };

    const multiply = function(a, b) {
        return a * b;
    };

    const divide = function(a, b) {
        return a / b;
    };

    console.log("Addition:", add(10, 20));
    console.log("Subtraction:", subtract(20, 10));
    console.log("Multiplication:", multiply(10, 20));
    console.log("Division:", divide(20, 10));
}

step2();


// STEP 3 - Experiment with var, let and const
function step3() {
    console.log("\nSTEP 3 - var, let and const");

    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    function multiply(a, b) {
        return a * b;
    }

    var result1 = add(10, 20);
    let result2 = subtract(20, 10);
    const result3 = multiply(10, 20);

    console.log("var:", result1);
    console.log("let:", result2);
    console.log("const:", result3);

    // Redeclaration

    var result1 = 50;

    // let result2 = 60;    // SyntaxError
    // const result3 = 70;  // SyntaxError

    // Reassignment

    result1 = 100;
    result2 = 200;

    // result3 = 300;       // TypeError

    console.log("Updated var:", result1);
    console.log("Updated let:", result2);
    console.log("Constant:", result3);
}

step3();


// STEP 4 - Variable Hoisting and TDZ
function step4() {
    console.log("\nSTEP 4 - Variable Hoisting and TDZ");

    // Experiment A - var

    console.log(x);        // undefined
    var x = 100;

    // Experiment B - let

    // console.log(y);     // ReferenceError
    let y = 200;

    // Experiment C - const

    // console.log(z);     // ReferenceError
    const z = 300;
}

step4();


// STEP 5 - Final Smart Calculator
function step5() {
    console.log("\nSTEP 5 - Final Smart Calculator");

    const calculatorName = "Smart Calculator";

    let firstNumber = 20;
    let secondNumber = 10;

    // Calling addition before declaration

    var addition = add(firstNumber, secondNumber);

    // Function Declaration

    function add(a, b) {
        return a + b;
    }

    // Function Expressions

    const subtract = function(a, b) {
        return a - b;
    };

    const multiply = function(a, b) {
        return a * b;
    };

    const divide = function(a, b) {
        if (b === 0) {
            return "Error: Division by zero";
        }
        return a / b;
    };

    let subtraction = subtract(firstNumber, secondNumber);
    let multiplication = multiply(firstNumber, secondNumber);
    let division = divide(firstNumber, secondNumber);

    console.log("Calculator:", calculatorName);

    console.log("\nFirst Number:", firstNumber);
    console.log("Second Number:", secondNumber);

    console.log("\nAddition:", addition);
    console.log("Subtraction:", subtraction);
    console.log("Multiplication:", multiplication);
    console.log("Division:", division);
}

step5();