// Import readline module to take your input
import * as readline from "readline";
// Create interface for input and output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Ask user to enter a string
rl.question("Enter a string :",(input : string) => {
 let reversed : string = "";
 // Loop from last character to first
 for (let i = input.length - 1; i >= 0; i--) {
    reversed += input[i];
 }    
 // Print reversed string
 console.log("Reversed string :",reversed);
 // close readline
 rl.close();
});