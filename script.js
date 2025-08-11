const paragraph = document.getElementById('myParagraph');
let text = paragraph.innerText;


const filterPunctuation = text.replace(/[^\w\s]/gi, "");
console.log(filterPunctuation);
const splitInArray = filterPunctuation.split(" ")
// console.log(splitInArray);

const wordCount = {};

for (let word of splitInArray) {
    if (word) {
       wordCount[word] = (wordCount[word] || 0) + 1
    }
}

// console.log(wordCount);

let occurences = Object.values(wordCount)

occurences = [...new Set(occurences)]
occurences.sort((a, b) => b - a);
const keys = Object.keys(wordCount);
const arr = occurences.slice(0, 12);

const filterWords = arr.map((item) => {
    return keys.find((key) => wordCount[key] === item)
})

console.log(filterWords);


const Dom = document.getElementById('myWordCloud');

let baseFont = 64;

function drawCloud() {
    Dom.innerHTML = '';
    for (let text of filterWords) {
        const p = document.createElement('p')
        p.style.fontSize = `${baseFont}px`
        p.textContent = text
        baseFont -= 4;
        Dom.append(p)
    }
    
}
drawCloud();
