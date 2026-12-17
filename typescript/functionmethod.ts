// 1st way declare function without Parameter and void reture type
function aMethod() {
    console.log("Hello aMethod");
}
aMethod(); // calling the method

// 2nd way  String parameter with void return type
function bMethod(name: string) {
    console.log("Hello " + name);
}
bMethod("Dhanush");

// 3th way any parameter with void return type 
function cMethod(Param: any) {
    console.log("Hello " + Param);
}
cMethod("India");

// 4th way string paramter with string reture type 
function dMethod(name: number): string {
    console.log(name);
    return "Dhanush";
}
dMethod(89);

// calling the function using reference variable 
let a = aMethod();
let b = bMethod("Kumar");
let d = dMethod(85);

console.log(a);
console.log(b);
console.log(d);


// function is stored in variabel
// 1st way is unnmaed function
let add = function (a: number, b: number): number {
    return a + b;
}
console.log(add(3, 5));

// 2nd way namee function
let substract = function sun(a: number, b: number): number {
    return a - b;
}
console.log((substract(9, 5)));


let square = (a: number): number => a * a
console.log(square(5));

let getTime = (): string => new Date().toISOString();
console.log(getTime());


const numbers: number[] = [1, 2, 3, 4, 5, 6];

const even = numbers.filter(n => n % 2 == 0);
console.log(even);