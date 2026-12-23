// reverse the string 
let str = "hello";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
}

console.log(reversed);   






//Reverse the array 
let numbers = [100, 200, 300, 50, 80];

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i] + " ");
} 

// <!--output :50,80,100,200,300  -->




// calculator

let a=20;
let b=30;
let operation=input("enter the operation");

if (operation == "+") {
    console.log(a + b);
}
else if (operation == "-") {
    console.log(a - b);
}
else if (operation == "*") {
    console.log(a * b);
}
else{
    console.log ("Invalid operation");
}  

   




