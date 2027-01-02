let biggestNumber = (number) => {
    let largestnumber = number[0];
    for (let i = 1; i < number.length; i++) {
        if (number[i] > largestnumber) {
            largestnumber = number[i];
        }
    }
    return (largestnumber);
}

let number = [-5, -2, -9];
let largestnumber = 13;
console.log(biggestNumber(number));

console.log(largestnumber);