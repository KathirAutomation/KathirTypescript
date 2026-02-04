export{}

//1.Find Highesh & second Highest values in an array
let list: number[] = [12,25,48,30,25];
const highNum = Math.max(...list);
console.log("Highest Number :" + highNum)
const secondNum = Math.max(...list.filter(num => num !==highNum));
console.log("Second Highest Number :" + secondNum)


//2.Find common values in an arrarys
let list1: number[] = [21,31,41,51,61,71,81];
let list2: number[] = [22,32,41,52,62,71,82];
const result = list1.filter(e1 => {
    return list2.includes(e1);
});
console.log("common values :" + result);

//3.Array.Pop & Array.shift methods
let array: number[] = [10,20,30,40];
const last = array.pop();
console.log("removed value :" + last)
const first = array.shift();
console.log("removed value :" + first)

//4.How to Find missing elements in a given Array 1 to 10
const givenarray: number[] = [1,2,3,4,5,6,9,10];
const fullarray = Array.from({length:10}, (_,i) =>i+1);
const missingarray = fullarray.filter(num => !givenarray.includes(num));
console.log("missing number :"+ missingarray);

//5.how to find even or odd numbers in array
const Number = [1,2,3,8,9,12,16];
const even = Number.filter(num => num % 2 === 0);
const odd = Number.filter(num => num %2 !== 0);
console.log ("EvenNum :" + even);
console.log("OddNum :" + odd);

//6.How to find the sum of all elements in array
const Number1 = [1,3,5,6];
let sum = 0;
for(let num of Number1){
sum+=num;
}
console.log("SumOfArray :"+ sum);

//7.how to find fictorial of a given number
function factorialNum(n: number): number{
if (n<=0){
    throw new Error("Factorial is not defined for neagtive Numbers");
    
}
let result =1;
for (let i=1;i<=n;i++){
result *=i;
}
return result;
}
console.log(factorialNum(5));

//8.how to find prime number in an array
function isPrime(num: number) {
    if (num <=1) return false;
    if (num === 2)return true;
    if (num % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(num); i +=2){
    if (num % i === 0) return false;
}
return true;
}


let Primearray: number[] = [1,2,3,8,9,12,16,17,19];
const primeNum = Primearray.filter(isPrime);
console.log("Prime numbers:", primeNum);

//9.how to find vowels from string
function findVowels(str : string){
    const matches = str.match(/[aeiouAEIOU]/g);
    return matches ? matches: [];
}
console.log(findVowels("Hello Typescript"));

//10.how to reverse a string
function reversestr(word: string){
    return word.split("").reverse().join("");
}
console.log(reversestr("Typescript"));

//11.how to swap two variables without using the third variable
let a:  number = 5;
let b: number = 10;
[a,b] = [b,a];
console.log("a :" +a);
console.log("b :"+b);

//12.How to compare two Arrays are Equal or Not
function ArrayEqualorNot(arr1: any[] , arr2: any[]){
    if(arr1.length !== arr2.length) return false;
    for (let i = 0; i < arr1.length; i++){
        if (arr1[i]!== arr2[i]) return false;
    }
    return true;
}
console.log(ArrayEqualorNot([1, 2, 3], [1, 2, 3]));
console.log(ArrayEqualorNot([1, 2, 3], [3, 2, 1]));

//13.how to find intersection of two arrays
function intesectionofarrays(array1: any[] , array2:any[]){
    return Array.from(new Set(array1.filter(value=> array2.includes(value))));
}
const a1 = [1, 2, 2, 3, 4]; 
const b1 = [2, 3, 3, 5]; 
console.log(intesectionofarrays(a1, b1));

//14.how to find union of two arrays
function unionarrays( ar1: any[], ar2: any[]){
    return Array.from(new Set([...ar1,...ar2]));
}
const a3 = [1, 2, 2, 3, 4];
const b3 = [2, 3, 3, 5];
console.log(unionarrays(a3, b3));

//15.Calculator
class calculator{
    a: number
    b: number

    constructor(a:number,b:number){
        this.a = a
        this.b = b

    }
    //method read
    read(a:number,b:number):void{
        this.a = a
        this.b = b
    }
    //method sum
    sum():number{
        return this.a + this.b
    }
    //Method Multiplr
    multiply():number{
        return  this.a * this.b
    }
}
const calc = new calculator(10,20)
console.log(calc.sum());
console.log(calc.multiply());
calc.read(5,6);
console.log(calc.sum());
console.log(calc.multiply());

//Reversing the sentence keeping all the first letter of the word in capital letter and unreversed

function scrambleWord(word:string): string{
const chars = word.split(" ");
const middle = chars[0].slice(1);
let reversed="";
for(let i=middle.length-1;i>=0;i--){
reversed +=middle[i];
 }

  // Rebuild word
  const scrambled = chars[0].charAt(0)+ reversed;
   return scrambled.charAt(0).toUpperCase() + scrambled.substring(1);
  //return  scrambled;
  
}

function scrambleSentence(sentence: string): string {
  return sentence
    .split(" ")
    .map(scrambleWord)
    .join(" ");
}
const input = "kolkata is the capital of west bengal";
const output = scrambleSentence(input);
console.log(output);