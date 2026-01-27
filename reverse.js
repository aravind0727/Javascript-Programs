function reverseNumber(num) {
    let reverse = 0;

    while (num !== 0) {
        reverse = reverse * 10 + (num % 10);
        num = Math.floor(num / 10); // FIX
    }

    return reverse;
}

let result = reverseNumber(12345);
console.log("Reversed number:", result);

