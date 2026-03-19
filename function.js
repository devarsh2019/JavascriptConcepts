name();
b();
//Function Statement or Function. Declaration
function name()
{
    console.log("Devarsh Jani");
}

//Function Expression
var b = function () {
    console.log("Devarsh Jani");
}

//Anonymous Fuction
//syntax error function statement requires a function name ,it works when function used as a value
// function () {

// }

//Named Function Expressions
var z = function xyz() {
    console.log("hello");
    console.log(xyz); // THis will work
}
z();  //THis will work
// xyz(); //THis will give syntax errror

//First Class Functions
var first = function(param1) {
    console.log("hello");
    console.log(param1); 
}

first(function xyz() { });

//Arrow Functions

//Call back Functions in JS
function x(y) {
    console.log("x");
    y();
}

x(function y() { console.log("y") });