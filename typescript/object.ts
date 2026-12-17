const person: {
    name:string;
    age:number;
    isStudent:boolean;
} = {
    name: "Dhanush",
    age: 25,
    isStudent:false
}

console.log(person.name);
console.log(person["age"]);

person.age = 26;
console.log(person["age"]);

