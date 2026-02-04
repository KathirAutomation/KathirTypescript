"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
//Find Highesh & second Highest values in an array
var list = [12, 25, 48, 30, 25];
var highNum = Math.max.apply(Math, list);
console.log("Highest Number :" + highNum);
var secondNum = Math.max.apply(Math, list.filter(function (num) { return num !== highNum; }));
console.log("Second Highest Number :" + secondNum);
//Find common values in an arrarys
var list1 = [21, 31, 41, 51, 61, 71, 81];
var list2 = [22, 32, 41, 52, 62, 71, 82];
var result = list1.filter(function (e1) {
    return list2.includes(e1);
});
console.log("common values :" + result);
//Array.Pop & Array.shift methods
var array = [10, 20, 30, 40];
var last = array.pop();
console.log("removed value :" + last);
var first = array.shift();
console.log("removed value :" + first);
//How to Find missing elements in a given Array 1 to 10
var givenarray = [1, 2, 3, 4, 5, 6, 9, 10];
var fullarray = Array.from({ length: 10 }, function (_, i) { return i + 1; });
var missingarray = fullarray.filter(function (num) { return !givenarray.includes(num); });
console.log("missing number :" + missingarray);
//how to find even or odd numbers in array
var Number = [1, 2, 3, 8, 9, 12, 16];
var even = Number.filter(function (num) { return num % 2 === 0; });
var odd = Number.filter(function (num) { return num % 2 !== 0; });
console.log("EvenNum :" + even);
console.log("OddNum :" + odd);
//How to find the sum of all elements in array
var Number1 = [1, 3, 5, 6];
var sum = 0;
for (var _i = 0, Number1_1 = Number1; _i < Number1_1.length; _i++) {
    var num = Number1_1[_i];
    sum += num;
}
console.log("SumOfArray :" + sum);
//how to find fictorial of a given number
function factorialNum(n) {
    if (n <= 0) {
        throw new Error("Factorial is not defined for neagtive Numbers");
    }
    var result = 1;
    for (var i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorialNum(5));
//how to find prime number in an array
function isPrime(num) {
    if (num <= 1)
        return false;
    if (num === 2)
        return true;
    if (num % 2 === 0)
        return false;
    for (var i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0)
            return false;
    }
    return true;
}
var Primearray = [1, 2, 3, 8, 9, 12, 16, 17, 19];
var primeNum = Primearray.filter(isPrime);
console.log("Prime numbers:", primeNum);
//how to find vowels from string
function findVowels(str) {
    var matches = str.match(/[aeiouAEIOU]/g);
    return matches ? matches : [];
}
console.log(findVowels("Hello Typescript"));
//how to reverse a string
function reversestr(word) {
    return word.split("").reverse().join("");
}
console.log(reversestr("Typescript"));
//how to swap two variables without using the third variable
var a = 5;
var b = 10;
_a = [b, a], a = _a[0], b = _a[1];
console.log("a :" + a);
console.log("b :" + b);
//How to compare two Arrays are Equal or Not
function ArrayEqualorNot(arr1, arr2) {
    if (arr1.length !== arr2.length)
        return false;
    for (var i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i])
            return false;
    }
    return true;
}
console.log(ArrayEqualorNot([1, 2, 3], [1, 2, 3]));
console.log(ArrayEqualorNot([1, 2, 3], [3, 2, 1]));
//how to find intersection of two arrays
function intesectionofarrays(array1, array2) {
    return Array.from(new Set(array1.filter(function (value) { return array2.includes(value); })));
}
var a1 = [1, 2, 2, 3, 4];
var b1 = [2, 3, 3, 5];
console.log(intesectionofarrays(a1, b1));
//how to find union of two arrays
function unionarrays(ar1, ar2) {
    return Array.from(new Set(__spreadArray(__spreadArray([], ar1, true), ar2, true)));
}
var a3 = [1, 2, 2, 3, 4];
var b3 = [2, 3, 3, 5];
console.log(unionarrays(a3, b3));
