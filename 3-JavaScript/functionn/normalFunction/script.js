function hello() {
    console.log("hello");
}
hello();

function num1to5() {
    for (let i = 1; i <= 5; i++) {
        console.log(i);

    }
}
num1to5();

function isAdult() {
    let age = 15;
    if (age >= 18) {
        console.log("Adult");
    } else {
        console.log("notAdult");

    }
}
isAdult();

function printPome() {
    console.log("twinkle twinkle little star");
    console.log("how i wander what you are");
}
printPome();

//roll the dice

function rollDice() {
    let random = Math.floor(Math.random() * 6) + 1;
    console.log(random);
}
rollDice();

//function with arguments 

function printInfo(name, age) {
    console.log(`${name}'s age is ${age}`);
}
printInfo("sagar", 23);

function sum(a, b) {
    console.log(a + b);
}
sum(2, 4);
sum(222, 421);
sum(2, 423);
sum(200, 4);

//pratice Qustion
function avgNum(a, b, c) {
    console.log((a + b + c) / 3);
}
avgNum(2, 4, 5);

//table of a number
function tableofNUm(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(num * i);
    }
}
tableofNUm(2);


//return key word
function sumVal(a, b) {
    console.log("hello");
    console.log("i am sagar");
    return a + b;
    console.log("fuck up!!!");

}
console.log(sumVal(sumVal(1, 4), 6));


//pratics Question

function sumNum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum = sum + i;
    }
    return sum;
}
console.log(sumNum(27));

let str = ["hey", "i", "am", "sagar"];
function conca(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        result = result + str[i];
    }
    return result;
}
console.log(conca(str));

//Scope of function
let greet = "hello";//global scope

function changeGreet() {
    let greet = "namaste";
    console.log(greet);//functoin scope

    function innerFun() {
        console.log(greet);//lexical scope
    }
    innerFun();
}
console.log(greet);
changeGreet();

//function expression

let sum1 = function (a, b) {
    return a + b;
}
//  sum1= function(a,b){
//     return "sagar";
// }
console.log(sum1(1, 2));

//higher order funciton
function greetCount(func, count) {
    for (let i = 1; i <= count; i++) {
        func();

    }
}
let greet1 = function () {
    console.log("hello");
}
// greetCount(function(){
//     console.log("sagar");
// },20)
greetCount(greet1, 20)

//higher order return function




function oddOrEvenFactory(request) {
    if (request == "odd") {
        return function (n) {
            console.log(!(n % 2 == 0));
        }
    } else if (request == "even") {
        return function (n) {
            console.log((n % 2 == 0));
        }
    } else {
        console.log("wrong request!!!");
    }
}
let func=oddOrEvenFactory("even");
func(8);

//methods 
const calculater ={
    num:45,
   sum: function(a,b){
    return a+b;
   },
   sub: function(a,b){
    return a-b;
   },
   mul: function(a,b){
    return a*b;
   },
   div: function(a,b){
    return a/b;
   }
};
console.log(calculater.sum(1,2));
console.log(calculater.mul(20,10));
//shorthand for method

const info ={
    name (myn){
        return myn;
    },
    gender (gen){
        return gen;
    }
}
console.log(info.name("sagar"));
console.log(info.name("m"));






