// Create a faulty calculator 
// This faulty calculator performs:
// 1.It takes two numbers as input from the user 
// 2. It performs the following 10% of the times:

// + --> -
// * --> +
// - --> /
// / --> **


let random = Math.random();
let a = prompt("Enter 1st number");
let c = prompt("Enter the operation to perform");
let b = prompt("Enter 2nd number");

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
    "**": "*"
}

// switch(c){
//     case "+":
//         console.log(parseInt(a)+parseInt(b));
//         break;
//     case "-":
//         console.log(a-b);
//         break;
//     case "*":
//         console.log(a*b);
//         break;
//     case "/":
//         console.log(a/b);
//         break;
//     case "**":
//         console.log(a**b);
//         break;

// }

if (random > 0.1) {
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`);
}else{
    c=obj[c];
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`);
}