let fs = require('fs')
text = fs.readFileSync("input.txt", "utf8")

word = fs.readFileSync("word.txt", "utf8")

n = text.length
m = word.length

start = new Date();

i = 0
while(i <= n - m){
    j = 0
    while(text[i + j] == word[j]){
        j++
    }
    if(j == m){
        p = new Date()
        console.log(i + 1, p - start)
    }
    i++
}

it = new Date()
console.log(it - start)
