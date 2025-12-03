let easyButton = document.getElementById('easyButton');
let mediumButton = document.getElementById('mediumButton');
let hardButton = document.getElementById('hardButton');



let firstNumberOne = document.getElementById('firstNumberOne');
let secondNumberOne = document.getElementById('secondNumberOne');
let userInputOne = document.getElementById('userInputOne');
let checkButton = document.getElementById('checkButton');
let restartButton = document.getElementById('restartButton');
let gameResult = document.getElementById('gameResult');


let firstNumberTwo = document.getElementById('firstNumberTwo');
let secondNumberTwo = document.getElementById('secondNumberTwo');
let userInputTwo = document.getElementById('userInputTwo');


let firstNumberThree = document.getElementById('firstNumberThree');
let secondNumberThree = document.getElementById('secondNumberThree');
let userInputThree = document.getElementById('userInputThree');


let firstNumberFour = document.getElementById('firstNumberFour');
let secondNumberFour = document.getElementById('secondNumberFour');
let userInputFour = document.getElementById('userInputFour');


let firstNumberFive = document.getElementById('firstNumberFive');
let secondNumberFive = document.getElementById('secondNumberFive');
let userInputFive = document.getElementById('userInputFive');


let firstNumberSix = document.getElementById('firstNumberSix');
let secondNumberSix = document.getElementById('secondNumberSix');
let userInputSix = document.getElementById('userInputSix');


let firstNumberSeven = document.getElementById('firstNumberSeven');
let secondNumberSeven = document.getElementById('secondNumberSeven');
let userInputSeven = document.getElementById('userInputSeven');






firstNumberOne.textContent = Math.ceil(Math.random() * 10);
secondNumberOne.textContent = Math.ceil(Math.random() * 10);
firstNumberTwo.textContent = Math.ceil(Math.random() * 10);
secondNumberTwo.textContent = Math.ceil(Math.random() * 10);
firstNumberThree.textContent = Math.ceil(Math.random() * 10);
secondNumberThree.textContent = Math.ceil(Math.random() * 10);
firstNumberFour.textContent = Math.ceil(Math.random() * 10);
secondNumberFour.textContent = Math.ceil(Math.random() * 10);
firstNumberFive.textContent = Math.ceil(Math.random() * 10);
secondNumberFive.textContent = Math.ceil(Math.random() * 10);
firstNumberSix.textContent = Math.ceil(Math.random() * 10);
secondNumberSix.textContent = Math.ceil(Math.random() * 10);
firstNumberSeven.textContent = Math.ceil(Math.random() * 10);
secondNumberSeven.textContent = Math.ceil(Math.random() * 10);

























checkButton.onclick = function() {
    let userInputValueOne = parseInt(userInputOne.value);
    let totalValueOne = parseInt(firstNumberOne.textContent) + parseInt(secondNumberOne.textContent);

    let userInputValueTwo = parseInt(userInputTwo.value);
    let totalValueTwo = parseInt(firstNumberTwo.textContent) - parseInt(secondNumberTwo.textContent);

    let userInputValueThree = parseInt(userInputThree.value);
    let totalValueThree = parseInt(firstNumberThree.textContent) * parseInt(secondNumberThree.textContent);

    let userInputValueFour = parseFloat(userInputFour.value);
    let totalValueFour = parseInt(firstNumberFour.textContent) / parseInt(secondNumberFour.textContent);
    //Here you have updated the value
    totalValueFour = Number(totalValueFour.toFixed(2));
    console.log(totalValueFour);
    console.log(typeof(totalValueFour));
    console.log(userInputValueFour);
    console.log(totalValueFour === userInputValueFour);

    let userInputValueFive = parseInt(userInputFive.value);
    let totalValueFive = Math.floor(parseInt(firstNumberFive.textContent) / parseInt(secondNumberFive.textContent));
    console.log(totalValueFive);

    let userInputValueSix = parseInt(userInputSix.value);
    let totalValueSix = parseInt(firstNumberSix.textContent) % parseInt(secondNumberSix.textContent);

    let userInputValueSeven = parseInt(userInputSeven.value);
    let totalValueSeven = parseInt(firstNumberSeven.textContent) ** parseInt(secondNumberSeven.textContent);


    //Nothing to write here
    if (userInputOne.value === "" || userInputTwo.value === "" || userInputThree.value === "" || userInputFour.value === "" || userInputFive.value === "" || userInputSix.value === "" || userInputSeven.value === "") {
        gameResult.textContent = "Please enter all the answers!";
        gameResult.style.backgroundColor = "#1e217c";
    }














    //Nothing to write here
    else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Congratulations! All answers are right.";
        gameResult.style.backgroundColor = "#028a0f";
    }






















    //six right seventh wrong //completed
    else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Exponentiation is wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Modulus is wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Floor Division is wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Division is wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication is wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction is wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition is wrong!";
        gameResult.style.backgroundColor = "orange";
    }














    //five right sixth and seventh wrong //completed
    else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Modulus and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Floor Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Floor Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Division and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Multiplication and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    }




    //confused and edited check if theres any debugg //completed
    else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication and Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction and Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction and Multiplication are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition and Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition and Multiplication are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition and Subtraction are wrong!";
        gameResult.style.backgroundColor = "orange";
    }














    //four right fifth, sixth and seventh wrong // IMCOMPLETE
    //Addition, subtraction, multiplication, division
    else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour) {
        gameResult.textContent = "Floor Division, Modulus and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Division, Modulus and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Division, Floor Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Division, Floor Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Multiplication, Modulus and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Multiplication, Floor Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication, Floor Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Multiplication, Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication, Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication, Division and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Subtraction, Modulus and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction, Floor Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Floor Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction, Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Division and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction, Multiplication and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Multiplication and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Multiplication and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Multiplication and Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Addition, Modulus and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Floor Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Floor Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Division and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Division and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Division and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Multiplication and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Multiplication and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Multiplication and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Multiplication and Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Subtraction and Exponentiation are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Subtraction and Modulus are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Subtraction and Floor Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Subtraction and Division are wrong!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Subtraction and Multiplication are wrong!";
        gameResult.style.backgroundColor = "orange";
    }

























    //corrected
    else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree) {
        gameResult.textContent = "Addition, Subtraction and Multiplication are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour) {
        gameResult.textContent = "Addition, Subtraction and Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Addition, Subtraction and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Subtraction and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Subtraction and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour) {
        gameResult.textContent = "Addition, Multiplication and Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Addition, Multiplication and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Multiplication and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Multiplication and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Addition, Division and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition, Floor Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Floor Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition, Modulus and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFour === totalValueFour) {
        gameResult.textContent = "Subtraction, Multiplication and Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Subtraction, Multiplication and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction, Multiplication and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Multiplication and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Subtraction, Division and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction, Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction, Floor Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Floor Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction, Modulus and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Multiplication, Division and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Multiplication, Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication, Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Multiplication, Floor Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication, Floor Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication, Modulus and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Division, Floor Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour && userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Division, Floor Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Division, Modulus and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFive === totalValueFive && userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Floor Division, Modulus and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    }
























    //corrected
    else if (userInputValueOne === totalValueOne && userInputValueTwo === totalValueTwo) {
        gameResult.textContent = "Addition and Subtraction are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueThree === totalValueThree) {
        gameResult.textContent = "Addition and Multiplication are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFour === totalValueFour) {
        gameResult.textContent = "Addition and Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Addition and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Addition and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueOne === totalValueOne && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Addition and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueThree === totalValueThree) {
        gameResult.textContent = "Subtraction and Multiplication are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFour === totalValueFour) {
        gameResult.textContent = "Subtraction and Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Subtraction and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Subtraction and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Subtraction and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFour === totalValueFour) {
        gameResult.textContent = "Multiplication and Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Multiplication and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Multiplication and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Multiplication and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour && userInputValueFive === totalValueFive) {
        gameResult.textContent = "Division and Floor Division are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFive === totalValueFive && userInputValueSix === totalValueSix) {
        gameResult.textContent = "Floor Division and Modulus are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFive === totalValueFive && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Floor Division and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueSix === totalValueSix && userInputValueSeven === totalValueSeven) {
        gameResult.textContent = "Modulus and Exponentiation are right!";
        gameResult.style.backgroundColor = "orange";
    }

















    //corrected
    else if (userInputValueOne === totalValueOne) {
        gameResult.textContent = 'Only Addition is right!';
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueTwo === totalValueTwo) {
        gameResult.textContent = 'Only Subtraction is right!';
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueThree === totalValueThree) {
        gameResult.textContent = 'Only Multiplication is right!';
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFour === totalValueFour) {
        gameResult.textContent = 'Only Division is right!';
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueFive === totalValueFive) {
        gameResult.textContent = 'Only Floor Division is right!';
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueSix === totalValueSix) {
        gameResult.textContent = 'Only Modulus is right!';
        gameResult.style.backgroundColor = "orange";
    } else if (userInputValueSeven === totalValueSeven) {
        gameResult.textContent = 'Only Exponentiation is right!';
        gameResult.style.backgroundColor = "orange";
    } else {
        gameResult.textContent = 'All answers are wrong, Please try again!';
        gameResult.style.backgroundColor = "#1e217c";
    }

}

restartButton.onclick = function() {

    firstNumberOne.textContent = Math.ceil(Math.random() * 10);
    secondNumberOne.textContent = Math.ceil(Math.random() * 10);
    userInputOne.value = "";
    gameResult.textContent = "";

    firstNumberTwo.textContent = Math.ceil(Math.random() * 10);
    secondNumberTwo.textContent = Math.ceil(Math.random() * 10);
    userInputTwo.value = "";

    firstNumberThree.textContent = Math.ceil(Math.random() * 10);
    secondNumberThree.textContent = Math.ceil(Math.random() * 10);
    userInputThree.value = "";

    firstNumberFour.textContent = Math.ceil(Math.random() * 10);
    secondNumberFour.textContent = Math.ceil(Math.random() * 10);
    userInputFour.value = "";

    firstNumberFive.textContent = Math.ceil(Math.random() * 10);
    secondNumberFive.textContent = Math.ceil(Math.random() * 10);
    userInputFive.value = "";

    firstNumberSix.textContent = Math.ceil(Math.random() * 10);
    secondNumberSix.textContent = Math.ceil(Math.random() * 10);
    userInputSix.value = "";

    firstNumberSeven.textContent = Math.ceil(Math.random() * 10);
    secondNumberSeven.textContent = Math.ceil(Math.random() * 10);
    userInputSeven.value = "";

}












































let firstNumberOneFive = document.getElementById('firstNumberOneFive');
let secondNumberOneFive = document.getElementById('secondNumberOneFive');
let userInputOneFive = document.getElementById('userInputOneFive');
let checkButtonFive = document.getElementById('checkButtonFive');
let restartButtonFive = document.getElementById('restartButtonFive');
let gameResultFive = document.getElementById('gameResultFive');
firstNumberOneFive.textContent = Math.ceil(Math.random() * 10);
secondNumberOneFive.textContent = Math.ceil(Math.random() * 10);

let firstNumberTwoFive = document.getElementById('firstNumberTwoFive');
let secondNumberTwoFive = document.getElementById('secondNumberTwoFive');
let userInputTwoFive = document.getElementById('userInputTwoFive');
firstNumberTwoFive.textContent = Math.ceil(Math.random() * 10);
secondNumberTwoFive.textContent = Math.ceil(Math.random() * 10);

let firstNumberThreeFive = document.getElementById('firstNumberThreeFive');
let secondNumberThreeFive = document.getElementById('secondNumberThreeFive');
let userInputThreeFive = document.getElementById('userInputThreeFive');
firstNumberThreeFive.textContent = Math.ceil(Math.random() * 10);
secondNumberThreeFive.textContent = Math.ceil(Math.random() * 10);

let firstNumberFourFive = document.getElementById('firstNumberFourFive');
let secondNumberFourFive = document.getElementById('secondNumberFourFive');
let userInputFourFive = document.getElementById('userInputFourFive');
firstNumberFourFive.textContent = Math.ceil(Math.random() * 10);
secondNumberFourFive.textContent = Math.ceil(Math.random() * 10);

let firstNumberFiveFive = document.getElementById('firstNumberFiveFive');
let secondNumberFiveFive = document.getElementById('secondNumberFiveFive');
let userInputFiveFive = document.getElementById('userInputFiveFive');
firstNumberFiveFive.textContent = Math.ceil(Math.random() * 10);
secondNumberFiveFive.textContent = Math.ceil(Math.random() * 10);



checkButtonFive.onclick = function() {
    let userInputValueOneFive = parseInt(userInputOneFive.value);
    let totalValueOneFive = parseInt(firstNumberOneFive.textContent) + parseInt(secondNumberOneFive.textContent);

    let userInputValueTwoFive = parseInt(userInputTwoFive.value);
    let totalValueTwoFive = parseInt(firstNumberTwoFive.textContent) - parseInt(secondNumberTwoFive.textContent);

    let userInputValueThreeFive = parseInt(userInputThreeFive.value);
    let totalValueThreeFive = parseInt(firstNumberThreeFive.textContent) * parseInt(secondNumberThreeFive.textContent);

    let userInputValueFourFive = parseFloat(userInputFourFive.value);
    let totalValueFourFive = parseInt(firstNumberFourFive.textContent) / parseInt(secondNumberFourFive.textContent);
    //Here you have updated the value
    totalValueFourFive = Number(totalValueFourFive.toFixed(2));
    console.log(totalValueFourFive);
    console.log(typeof(totalValueFourFive));
    console.log(userInputValueFourFive);
    console.log(totalValueFourFive === userInputValueFourFive);

    let userInputValueFiveFive = parseInt(userInputFiveFive.value);
    let totalValueFiveFive = Math.floor(parseInt(firstNumberFiveFive.textContent) / parseInt(secondNumberFiveFive.textContent));
    console.log(totalValueFiveFive);



    //Nothing to write here
    if (userInputOneFive.value === "" && userInputTwoFive.value === "" && userInputThreeFive.value === "" && userInputFourFive.value === "" && userInputFiveFive.value === "") {
        gameResultFive.textContent = "Please enter all the answers!";
        gameResultFive.style.backgroundColor = "#1e217c";
    }














    //Nothing to write here
    else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Congratulations! All answers are right.";
        gameResultFive.style.backgroundColor = "#028a0f";
    }




















































    //four right fifth, sixth and seventh wrong // IMCOMPLETE
    //Addition, subtraction, multiplication, division
    else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = "Floor Division is wrong!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Division is wrong!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive && userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Multiplication is wrong!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Subtraction is wrong!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Addition is wrong!";
        gameResultFive.style.backgroundColor = "orange";
    }















    //corrected
    else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive) {
        gameResultFive.textContent = "Addition, Subtraction and Multiplication are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive && userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = "Addition, Subtraction and Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Addition, Subtraction and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = "Addition, Multiplication and Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Addition, Multiplication and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Addition, Division and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = "Subtraction, Multiplication and Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Subtraction, Multiplication and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive && userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Subtraction, Division and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Multiplication, Division and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    }
























    //corrected
    else if (userInputValueOneFive === totalValueOneFive && userInputValueTwoFive === totalValueTwoFive) {
        gameResultFive.textContent = "Addition and Subtraction are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueThreeFive === totalValueThreeFive) {
        gameResultFive.textContent = "Addition and Multiplication are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = "Addition and Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueOneFive === totalValueOneFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Addition and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive && userInputValueThreeFive === totalValueThreeFive) {
        gameResultFive.textContent = "Subtraction and Multiplication are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive && userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = "Subtraction and Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Subtraction and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueThreeFive === totalValueThreeFive && userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = "Multiplication and Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueThreeFive === totalValueThreeFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Multiplication and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueFourFive === totalValueFourFive && userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = "Division and Floor Division are right!";
        gameResultFive.style.backgroundColor = "orange";
    }

















    //corrected
    else if (userInputValueOneFive === totalValueOneFive) {
        gameResultFive.textContent = 'Only Addition is right!';
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueTwoFive === totalValueTwoFive) {
        gameResultFive.textContent = 'Only Subtraction is right!';
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueThreeFive === totalValueThreeFive) {
        gameResultFive.textContent = 'Only Multiplication is right!';
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueFourFive === totalValueFourFive) {
        gameResultFive.textContent = 'Only Division is right!';
        gameResultFive.style.backgroundColor = "orange";
    } else if (userInputValueFiveFive === totalValueFiveFive) {
        gameResultFive.textContent = 'Only Floor Division is right!';
        gameResultFive.style.backgroundColor = "orange";
    } else {
        gameResultFive.textContent = 'All answers are wrong, Please try again!';
        gameResultFive.style.backgroundColor = "#1e217c";
    }

}

restartButtonFive.onclick = function() {

    firstNumberOneFive.textContent = Math.ceil(Math.random() * 10);
    secondNumberOneFive.textContent = Math.ceil(Math.random() * 10);
    userInputOneFive.value = "";
    gameResultFive.textContent = "";

    firstNumberTwoFive.textContent = Math.ceil(Math.random() * 10);
    secondNumberTwoFive.textContent = Math.ceil(Math.random() * 10);
    userInputTwoFive.value = "";

    firstNumberThreeFive.textContent = Math.ceil(Math.random() * 10);
    secondNumberThreeFive.textContent = Math.ceil(Math.random() * 10);
    userInputThreeFive.value = "";

    firstNumberFourFive.textContent = Math.ceil(Math.random() * 10);
    secondNumberFourFive.textContent = Math.ceil(Math.random() * 10);
    userInputFourFive.value = "";

    firstNumberFiveFive.textContent = Math.ceil(Math.random() * 10);
    secondNumberFiveFive.textContent = Math.ceil(Math.random() * 10);
    userInputFiveFive.value = "";

}





























let firstNumberOneThree = document.getElementById('firstNumberOneThree');
let secondNumberOneThree = document.getElementById('secondNumberOneThree');
let userInputOneThree = document.getElementById('userInputOneThree');
let checkButtonThree = document.getElementById('checkButtonThree');
let restartButtonThree = document.getElementById('restartButtonThree');
let gameResultThree = document.getElementById('gameResultThree');
firstNumberOneThree.textContent = Math.ceil(Math.random() * 10);
secondNumberOneThree.textContent = Math.ceil(Math.random() * 10);

let firstNumberTwoThree = document.getElementById('firstNumberTwoThree');
let secondNumberTwoThree = document.getElementById('secondNumberTwoThree');
let userInputTwoThree = document.getElementById('userInputTwoThree');
firstNumberTwoThree.textContent = Math.ceil(Math.random() * 10);
secondNumberTwoThree.textContent = Math.ceil(Math.random() * 10);

let firstNumberThreeThree = document.getElementById('firstNumberThreeThree');
let secondNumberThreeThree = document.getElementById('secondNumberThreeThree');
let userInputThreeThree = document.getElementById('userInputThreeThree');
firstNumberThreeThree.textContent = Math.ceil(Math.random() * 10);
secondNumberThreeThree.textContent = Math.ceil(Math.random() * 10);




checkButtonThree.onclick = function() {
    let userInputValueOneThree = parseInt(userInputOneThree.value);
    let totalValueOneThree = parseInt(firstNumberOneThree.textContent) + parseInt(secondNumberOneThree.textContent);

    let userInputValueTwoThree = parseInt(userInputTwoThree.value);
    let totalValueTwoThree = parseInt(firstNumberTwoThree.textContent) - parseInt(secondNumberTwoThree.textContent);

    let userInputValueThreeThree = parseInt(userInputThreeThree.value);
    let totalValueThreeThree = parseInt(firstNumberThreeThree.textContent) * parseInt(secondNumberThreeThree.textContent);




    //Nothing to write here
    if (userInputOneThree.value === "" && userInputTwoThree.value === "" && userInputThreeThree.value === "") {
        gameResultThree.textContent = "Please enter all the answers!";
        gameResultThree.style.backgroundColor = "#1e217c";
    }














    //Nothing to write here
    else if (userInputValueOneThree === totalValueOneThree && userInputValueTwoThree === totalValueTwoThree && userInputValueThreeThree === totalValueThreeThree) {
        gameResultThree.textContent = "Congratulations! All answers are right.";
        gameResultThree.style.backgroundColor = "#028a0f";
    }






















































































    //corrected
    else if (userInputValueOneThree === totalValueOneThree && userInputValueTwoThree === totalValueTwoThree) {
        gameResultThree.textContent = "Addition and Subtraction are right!";
        gameResultThree.style.backgroundColor = "orange";
    } else if (userInputValueOneThree === totalValueOneThree && userInputValueThreeThree === totalValueThreeThree) {
        gameResultThree.textContent = "Addition and Multiplication are right!";
        gameResultThree.style.backgroundColor = "orange";
    } else if (userInputValueTwoThree === totalValueTwoThree && userInputValueThreeThree === totalValueThreeThree) {
        gameResultThree.textContent = "Subtraction and Multiplication are right!";
        gameResultThree.style.backgroundColor = "orange";
    }

















    //corrected
    else if (userInputValueOneThree === totalValueOneThree) {
        gameResultThree.textContent = 'Only Addition is right!';
        gameResultThree.style.backgroundColor = "orange";
    } else if (userInputValueTwoThree === totalValueTwoThree) {
        gameResultThree.textContent = 'Only Subtraction is right!';
        gameResultThree.style.backgroundColor = "orange";
    } else if (userInputValueThreeThree === totalValueThreeThree) {
        gameResultThree.textContent = 'Only Multiplication is right!';
        gameResultThree.style.backgroundColor = "orange";
    } else {
        gameResultThree.textContent = 'All answers are wrong, Please try again!';
        gameResultThree.style.backgroundColor = "#1e217c";
    }

}

restartButtonThree.onclick = function() {

    firstNumberOneThree.textContent = Math.ceil(Math.random() * 10);
    secondNumberOneThree.textContent = Math.ceil(Math.random() * 10);
    userInputOneThree.value = "";
    gameResultThree.textContent = "";

    firstNumberTwoThree.textContent = Math.ceil(Math.random() * 10);
    secondNumberTwoThree.textContent = Math.ceil(Math.random() * 10);
    userInputTwoThree.value = "";

    firstNumberThreeThree.textContent = Math.ceil(Math.random() * 10);
    secondNumberThreeThree.textContent = Math.ceil(Math.random() * 10);
    userInputThreeThree.value = "";

}