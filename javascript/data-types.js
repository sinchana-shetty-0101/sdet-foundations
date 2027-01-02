// Create 6 variables: a string, a number, a boolean, null, undefined and an object. Write your guess for each typeof as a comment, then print the real result.

let aString;
let aNumber;
let aBoolean;
let aNull;
let aUndefined;
let aObject;

aString = "Hello";
console.log(typeof (aString)); //String

aNumber = 123;
console.log(typeof (aNumber)); //Number

aBoolean = true;
console.log(typeof (aBoolean)); //Boolean

aNull = null;
console.log(typeof (aNull)); //object

aUndefined = undefined;
console.log(typeof (aUndefined)); //undefined

aObject = [
    { name: "login", status: "pass" }
];
console.log(typeof (aObject)); //Object