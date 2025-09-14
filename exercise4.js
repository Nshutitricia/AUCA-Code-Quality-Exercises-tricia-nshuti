// Implement a JavaScript function to calculate the Fibonacci sequence up to a given number.

function fibonnacciSequence(n){
    if (n <= 0) return 0;   
    if (n === 1) return 1;  
    return fibonnacciSequence(n - 1) + fibonnacciSequence(n - 2);

}