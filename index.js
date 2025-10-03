// #Question 1
function sumOfArray(numbers) {
    let total = 0;
    for (let value of numbers) {
        total += value;
    }
    return total;
}

let data = [2, 5, 8, 10];
console.log("Sum:", sumOfArray(data));


// #question 2
function countOddEven(anuArr) {
    let anuOdd = 0, anuEven = 0;

    for (let anuNum of anuArr) {
        if (anuNum % 2 === 0) {
            anuEven++;
        } else {
            anuOdd++;
        }
    }

    return { odd: anuOdd, even: anuEven };
}
let anuData = [1, 2, 3, 4, 5, 6];
let anuResult = countOddEven(anuData);
console.log("Odd:", anuResult.odd, "Even:", anuResult.even);



// #question 3
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(token => token.charAt(0).toUpperCase() + token.slice(1))
        .join(" ");
}
let message = "hello world from javascript";
console.log(capitalizeWords(message)); 



