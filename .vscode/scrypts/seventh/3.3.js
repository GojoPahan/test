let fs = require('fs')
S = fs.readFileSync("input.txt", "utf8")

SubS = fs.readFileSync("word.txt", "utf8")

n = S.length
m = SubS.length

hSubS = 0
hS = 0
k = m-1
st2 = 1

start = new Date()

while(k >= 0){
    hSubS += SubS.charCodeAt(k)* st2
    hS += S.charCodeAt(k)* st2
    st2 = st2 * 2;
    k=k-1
}

st2 = st2/2

i = 0
while(i <= n - m){
    if(hSubS == hS){
        j = 0
        while(S[i + j] == SubS[j]){
            j++
        }
        if(j == m){
            cur = new Date()
            console.log(i + 1, cur - start)
        }
    }
    i++
    if(i <= n - m){
        hS = (hS - S.charCodeAt(i - 1) * st2) * 2  + S.charCodeAt(i + m - 1)
    }
}

it = new Date()
console.log(it - start)