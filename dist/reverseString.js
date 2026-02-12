"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Import readline module to take your input
const readline = require("readline");
// Create interface for input and output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// Ask user to enter a string
rl.question("Enter a string :", (input) => {
    let reversed = "";
    // Loop from last character to first
    for (let i = input.length - 1; i >= 0; i--) {
        reversed += input[i];
    }
    // Print reversed string
    console.log("Reversed string :", reversed);
    // close readline
    rl.close();
});
//# sourceMappingURL=reverseString.js.map