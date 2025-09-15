let fs = require('fs')
S = fs.readFileSync('input.txt', 'utf8')

start = new Date()
T = fs.readFileSync("word.txt", "utf8")
n = S.length
m = T.length
pi = new Array()
pi[0] = 0
k = 0
for (q = 1; q < m; q++)
{
    while (k > 0 && T[k] != T[q])
        k = pi[k - 1]
    if (T[k] == T[q])
        k++
    pi[q] = k
}

alph = new Array()
for (i = 0; i < m; i++)
    alph[T[i]] = 0

aut = new Array(m + 1)
for (i = 0; i <= m; i++)
    aut[i] = new Array()

for (c in alph)
    aut[0][c] = 0

for (i = 0; i <= m; i++)
    for (c in alph)
    {   
        if (i > 0 && c != T[i])
            aut[i][c] = aut[pi[i - 1]][c]
        if (c == T[i])
            aut[i][c] = i + 1
    } 

p = 0    
for (let j = 0; j < n; j++) {
    if (!aut[p][S[j]])
        aut[p][S[j]] = 0
    p = aut[p][S[j]]
    if (p == m){
        curr = new Date()
        console.log(j - m + 2, curr - start)
    }
}

it = new Date()
console.log(it - start)


