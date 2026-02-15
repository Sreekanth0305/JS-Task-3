//SECTION 1 – String & Type Conversion Tasks

//TASK 1 – Full Name Builder

let firstName = "Naveen"
let lastName = "Kumar"

// 1. Print using +
console.log(firstName + " " + lastName)  // The o/p is Naveen Kumar

// 2. Print using template string
console.log(`${firstName} ${lastName}`) // The o/p is Naveen Kumar

// 3. Print length of full name
let fullName = `${firstName} ${lastName}`
console.log(fullName.length)              // The o/p is 12

//TASK 2 – Predict Type (Predict the output type)

console.log(typeof("5" + 2))  //string - If one value is string,  then the output is a string.

console.log(typeof(5 + "2"))  //string - If one value is string, then the output is a string.

console.log(typeof(true + 1)) //number - If Boolean converts to number then true value is 1 & the other value is number then the output is number type.

console.log(typeof(false + "hello")) //string - If one value is string, then the output is a string.

console.log(typeof(null + 1))  //number - Null converts to 0 & the other value is number then the output is number type.

//TASK 3 – Manual Type Conversion (Convert using Number())

console.log(Number("100"))      // The o/p is 100
console.log(Number("10.5"))     // The o/p is 10.5
console.log(Number("abc"))      // The o/p is NaN
console.log(Number(true))       // The o/p is 1
console.log(Number(false))      // The o/p is 0
console.log(Number(null))       // The o/p is 0
console.log(Number(undefined))  // The o/p is NaN

//The "abc" and undefined returns NaN.

//TASK 4 – Boolean Truthy/Falsy Test (Print Boolean Results of)

console.log(Boolean(0))          // The o/p is false
console.log(Boolean(1))          // The o/p is true
console.log(Boolean(""))         // The o/p is false
console.log(Boolean("hello"))    // The o/p is true
console.log(Boolean(null))       // The o/p is false
console.log(Boolean(undefined))  // The o/p is false
console.log(Boolean([]))         // The o/p is true
console.log(Boolean({}))         // The o/p is true

//Why [] is true?
//In JavaScript, arrays are a type of object.All objects are truth, even if they are empty.

//Why {} is true?
//All objects in JavaScript are truth.Even if they are empty.

//SECTION 2 – Flow Control Tasks

//TASK 5 – Even or Odd

let num = 7

if (num % 2 == 0) {
    console.log(num + " is Even")
} else {
    console.log(num + " is Odd")  //7 is Odd
}

//TASK 6 – Grade System

let marks = 75
 
if (marks >= 50 && marks<=74) {
    console.log("Grade C")
} else if (marks >= 75 && marks<=89) {
    console.log("Grade B")                     
} else if (marks >= 90) {
    console.log("Grade A")
} else {
    console.log("Fail")
}                                       //The O/p is Grade B

//TASK 7 – Switch Day Finder

let dayNumber = 3

switch (dayNumber) {
    case 0: console.log("Sunday");break;
    case 1: console.log("Monday");break;
    case 2: console.log("Tuesday");break;
    case 3: console.log("Wednesday");break; 
    case 4: console.log("Thursday");break;
    case 5: console.log("Friday");break;
    case 6: console.log("Saturday");break;
    default: console.log("Invalid day")     
}                                           //The o/p is Wednesday.

//SECTION 3 – Loop Tasks

//TASK 8 – Reverse Counting (Using for loop)

for (let i = 5; i >= 1; i--) {
    console.log(i)
}                                //we will get the o/p from 5 to 1 in line by line.

//TASK 9 – Multiplication Table (Print table of 3)

for (let i = 1; i <= 10; i++) {
     console.log(`3 x ${i} = ${3 * i}`)
}                                        // The o/p is mutliplication of 3 from 1 to 10.

//TASK 10 – Sum of First 10 Numbers (Using for loop)

let sum = 0
for (let a = 1; a <= 10; a++) {
    sum = sum + a
}
console.log('Final sum=' + sum)           // Final sum = 55.


//BONUS – Mentor Level 

if("0"){
    console.log("true block")   
}else{
    console.log("false block")
}                               // The o/p is true block.
//In the if Condtion the value is "0" means it is a string value.so the o/p is tue block.