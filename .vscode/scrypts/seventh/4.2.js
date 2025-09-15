let fs = require('fs')
S = fs.readFileSync("input.txt", "utf8")

SubS = fs.readFileSync("word.txt", "utf8")

n = S.length
m = SubS.length

pi = new Array()
pi[0] = 0
k = 0

start = new Date()

for (i=1;i<=m;i++){
    while((k>0)&&(SubS.charAt(k) != SubS.charAt(i))){
        k=pi[k-1]
    }
    if(SubS.charAt(k) == SubS.charAt(i)){
        k++
    }
    pi[i] = k
}

k = 0
for(i = 0;i < n;i++){
    while(SubS[k] == S[i]){
        k++
        i++    
        if(k == m){
            cur = new Date()
            console.log(i - m + 1, cur - start)
            k = pi[k-1]
        }
    }
    while(k>0){
        k=pi[k-1]
        while(SubS[k] == S[i]){
            k++
            i++    
            if(k == m){
                cur = new Date()
                console.log(i - m + 1, cur - start)
                k = pi[k-1]
            }
        }
    }
}

it = new Date()
console.log(it - start)