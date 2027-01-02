let countVowels = (word) => {
    let wordByWord = [...word];
    let count = 0;
    let vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"]
    for (let i = 0; i < wordByWord.length; i++) {
        if (vowels.includes(wordByWord[i]))
            count++;
    }
    return count;
}
let word = "playwright";
console.log(countVowels(word));