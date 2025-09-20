let a1: string = 'hello';
let b1: string = 'owu';
let c1: string = 'com';
let d1: string = 'ua';

let number: number = 1;
let ten: number = 10;
let minus: number = -999;
let first_numbers: number = 123;
let pi: number = 3.14;
let number2: number = 2.7;
let number3: number = 16;

let good: boolean = true;
let bad: boolean = false;

console.log(a1, b1, c1, d1, number, ten, minus, first_numbers, pi, number2, number3, good, bad);



let firstName: string = 'Vasilevich';
let middleName: string = 'Nazar';
let lastName: string = 'Stepanovich';

let person: string = firstName + ' ' + middleName + ' ' + lastName;
console.log(person);



let a: number = 100;
let b: string = '100';
let c: boolean = true;

console.log(typeof a);
console.log(typeof b);
console.log(typeof c);



let name_1: string = 'Nazar';
let surname: string = 'Vasilevich';
let age: number = 25;

console.log(name_1, surname, age);
type User ={
    name: string,
    surname: string,
    age: number
}
let user: User = {
    name: 'Nazar',
    surname: 'Vasilevich',
    age: 25
};

console.log(user);