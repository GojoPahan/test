let fs = require('fs')
S = fs.readFileSync('input.txt', 'utf8')

T = fs.readFileSync("word.txt", "utf8")

N = new Array()
m = T.length
start = new Date()
for(j = 0;j < m - 1; j++){
    N[T[j]] = m -j - 1
}


pos = new Array()
i = 0
index = 0
while(i <= S.length - m){
    j = m - 1
    while(j >=0 && T[j] == S[i + j]){
        j--
    }
    if(j < 0){
        pos[index++] = i + 1
    }

    shift = N[S[i + m - 1]] != undefined ? N[S[i + m - 1]]: m
    i+=shift
}

for (j in pos){
    cur = new Date()
    console.log(pos[j], cur - start)
}

it = new Date()
console.log(it - start)
