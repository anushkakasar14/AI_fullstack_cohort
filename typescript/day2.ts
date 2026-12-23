// Array in TS

const arr:number[]=[10,20,50,45]
console.log(arr)


const arr2:any[]=[10,"20",50,65,]
console.log(arr2)


const account_type:string[]=["saving","current","FD","Loan","RD"]
// Adding a new element to the array
account_type.push("NRI")

console.log(account_type)

// -------------------------------------------------------------



// Union in TS - |
// both data types allowed for a variable
let userId:number|string
let phone :number|string

userId=100;
userId="ABC123"
// userId=true  this will give type error as boolean is not allowed
console.log(userId)

phone=9876543210
console.log(phone)





// *********************************************************************
// Object in TS

const obj: {id:number, name:string, email:string}={
    id:1,
    name:"John Doe",
    email:"john.doe@example.com"
}

console.log(obj)


// -------------------------------------------------------------------
// Optional Chaining in JS - ?   (use to avoid errors and bugs in the code)
// Optional chaining is a feature in TypeScript that allows you to safely access nested properties of an object without having to check if each property in the chain exists.
//  It helps prevent runtime errors when trying to access properties of undefined or null objects.


const obj3: {id:number, name:string, email?:string}={
    id:1,
    name:"John Doe",
    
}
console.log(obj3)   




// -----------------------------------------------------------------

// Function in TS
// 
const demo=(name:string=`John Doe`, id:number=1)=>{
    console.log(`Name is ${name} and ID is ${id}`)
}
demo("Alice", 101)
demo()

// Function with return type:we can specify function to return a specific type of value, such as a number, string, or boolean. 
// This helps to ensure that the function returns the expected type of value, and can help catch errors at compile time.
const add=(a:number, b:number):number=>{
    return a+b
}
console.log(add(10, 20))





// when nothing is returned from the function, we can use void as the return type.
const printMessage=():void=>{
    console.log("Hello, World!")
}
printMessage()



