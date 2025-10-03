function reverseWords(sentence) {
    return sentence.split(/\s+/).reverse().join(' ');
}

const input = "Hello World";
const output = reverseWords(input);
console.log(output);
