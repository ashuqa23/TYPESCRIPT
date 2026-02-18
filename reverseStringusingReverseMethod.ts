// Define a string
/* let str: string = "Hello world";
// Reverse the string using built-in method
let reversed: string = str.split("").reverse().join("");
// Print the result
console.log("Original string:",str);
console.log("Reversed string:",reversed); n*/
// Import readline module to take user input (Node.js environment)
import * as readline from "readline";

// Create interface for input and output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Ask user to enter a string
rl.question("Enter a string: ", (input: string) => {

    // Reverse the string using built-in methods
    const reversedString: string = input
        .split("")     // Step 1: Convert string into array of characters
        .reverse()     // Step 2: Reverse the array
        .join("");     // Step 3: Join array back into string

    console.log("Reversed string:", reversedString);

    rl.close(); // Close the input stream
});
