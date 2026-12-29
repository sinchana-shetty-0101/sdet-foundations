let even = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        console.log(`${i} even`);
        even++;
    }
    else {
        console.log(`${i} odd`);
    }
}
console.log(`Count of even numbers: ${even}`);