
// Type Alias:
// ALias in TypeScript allows you to create a new name for a type. 
// It can be used to define the shape of an object, a union type, or any other type. 
// Type aliases are often used to make code more readable and maintainable.
// use to define structure of an object, including its properties and methods.
// union is allow here
// union | primitive | Tuple
type Person = {name:string, age:number, email?:string}

const person1: Person = {
    name: "Alice",
    age: 30,
    email:"alice@example.com"
}

const person2: Person = {
    name: "Bob",
    age: 25,
    email:"abc@example.com"
}






// ------------------------------------------------------------------------------------


// Interface in TS:
// it allows you to define the structure of an object, including its properties and methods. 
// It is similar to a type alias, but it can be extended and implemented by classes.
// can just give specific structure of an object, including its properties and methods.
// union is not allow here
interface PersonInterface { 
    name: string;
    age: number;
    email: string; 
}

const person3: PersonInterface = {
    name: "Charlie",
    age: 35,
    email: "charlie@example.com"
}



// ------------------------------------------------

interface object3{
    readonly id:number,  //this is readonly property, it cannot be modified after initialization
    isOnRole:string,
    name:string,
    email:string

}

const obj4:object3={
    id: 1,
    isOnRole: "Admin",
    name: "John Doe",
    email: "john.doe@example.com"
}

console.log(obj4)





// interface Inheritance :{Extends}

// can inherit from another interface using the extends keyword. 
// This allows you to create a new interface that includes all the properties and methods of the parent interface, as well as any additional properties or methods defined in the child interface.





// Type Narrow Functions in TypeScript:
// it means checking a value type before performing operations on it.
// this is specially useful when working with union types, where a variable can hold multiple types of values.

