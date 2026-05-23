// Question no 1

var cityName = prompt("Enter your City");

if (cityName === "Karachi") {
    alert("Welcome to city of lights");
}


// Question no 2

var gender = prompt("Enter your gender");
var message = "Not Matched";

if (gender === "Male") {
    message = "Hello, Sir";
}
if (gender === "Female") {
    message = "Hello, Ma'am";
}
alert(message);

// Question no 3

var trafficSignal = prompt("Enter traffic signal color");
var sign = "error";

if (trafficSignal === "Red") {
    sign = "Must Stop";
}

if (trafficSignal === "Yellow") {
    sign = "Ready to Move";
}

if (trafficSignal === "Green") {
    sign = "Move Now";
}
alert(sign);


// Question no 4

var remainingFuel = prompt("Enter the remaining fuel in car");

if (remainingFuel < "0.25L") {
    alert("Please refill the fuel in your car");
}

// Question no 5 a

var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}
//  true bcz this is pre increment

// Question no 5 b

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

//  False bcz this is post increment 

// Question no 5 c
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}
// condition 2 is true because c++ first condition me store hua and 2nd condition me vallue 13 k equal hojaegi
//  cpndition 4 is also true q k ++c k bd value 14 store hojaegi tou ++c < 14 nhi hoga, and condition 4 true hojaegi

// Question no 5 d

var materialCost = 20000; 
var laborCost = 2000; 
var totalCost = materialCost + laborCost; 
if (totalCost === laborCost + materialCost){ 
alert("The cost equals"); 
}

// materialCost + laborCost OR laborCost + materialCost dono ki value same aegi


// Question no 5 e

 if (true){ 
alert("True"); 
} 
if (false){ 
alert("False"); 
}

// Question no 5 f

 if("car" < "cat"){ 
alert("car is smaller than cat"); 
}

// Question no 7  Guess game:

var number = 5
var userGuess = +prompt("Guess the secret number");

if(userGuess === number){
    alert("Bingo! Correct Answer");
}
if(userGuess + 1 === number){
    alert("Close enough to the correct answer");
}

// Question no 8

var num = +prompt("Enter a number");
if(num % 3 === 0 ){
      alert("The number is divisible by 3");
}

// Question no 9

var num1 = +prompt("Enter a number");

if (num1 % 2 === 0) {
  alert("The number is even");
} else {
  alert("The number is odd");
}

// Question no 10

var temperature = prompt("What is the temperature outside?");

if(temperature > 40){
    alert("It is too hot outside.");
}
else if(temperature > 30){
    alert("The Weather today is Normal.");
}
else if(temperature > 20){
    alert("Today’s Weather is cool.");
}
else if(temperature > 10){
    alert("OMG! Today’s weather is so Cool.");
}

// Question no 11

var firstNumber = Number(prompt("Enter first number"));
var secondNumber = Number(prompt("Enter second number"));
var operation = prompt("Enter operation: +, -, *, /, %");


if(operation === "+"){
  alert("Result is: " + (firstNumber + secondNumber));
} 

else if(operation === "-") {
  alert("Result is: " + (firstNumber - secondNumber));
} 

else if(operation === "*") {
  alert("Result is: " + (firstNumber * secondNumber));
} 

else if(operation === "/") {
  alert("Result is: " + (firstNumber / secondNumber));
} 

else if(operation === "%") {
  alert("Result is: " + (firstNumber % secondNumber));
} 

else{
  alert("Invalid operation");
}

// Question no 7

var subject1 = Number(prompt("Enter marks obtained in subject 1"));
var subject2 = Number(prompt("Enter marks obtained in subject 2"));
var subject3 = Number(prompt("Enter marks obtained in subject 3"));

var totalMarks = Number(prompt("Enter total marks", "300"));

var marksObtained = subject1 + subject2 + subject3;
var percentage = (marksObtained / totalMarks) * 100;

var grade;
var remarks;

if(percentage >= 80){
  grade = "A-one";
  remarks = "Excellent";
}

else if(percentage >= 70) {
  grade = "A";
  remarks = "Good";
} 
else if(percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} 
else {
  grade = "Fail";
  remarks = "Sorry";
}


document.write("<h2>Marks Sheet</h2>");

document.write("Total marks : " + totalMarks + "<br>");
document.write("Marks obtained : " + marksObtained + "<br>");
document.write("Percentage : " + percentage + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks);