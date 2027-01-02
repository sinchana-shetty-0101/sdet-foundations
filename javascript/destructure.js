const test = { name: "search", status: "fail", time: 12 };

const { name, status } = test

console.log(name, status);

let retest = { ...test, status: "pass" };

console.log(test);
console.log(retest);