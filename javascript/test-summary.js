const results = [
    { name: "login", status: "pass" },
    { name: "search", status: "fail" },
    { name: "checkout", status: "pass" }
];

let getSummary = (list) => {
    let final = { pass: 0, fail: 0 }
    for (const response of list) {
        let choice = response.status;
        if (choice in final) {
            final[choice]++;
        }
    }

    return final;
};

console.log(getSummary(results));