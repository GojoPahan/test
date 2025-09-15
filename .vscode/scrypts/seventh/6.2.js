let fs = require('fs')

input = fs.readFileSync('input.txt', 'utf8')
S = input

T = fs.readFileSync("word.txt", "utf8")

start = new Date()
stopTable = new Array()
patternLength = T.length
for (i = 0; i < patternLength - 1; i++)
    stopTable[T[i]] = i
suffshift = new Array(patternLength + 1).fill(patternLength)
z = new Array(patternLength).fill(0)

maxZidx = 0
maxZ = 0

for (j = 1; j < patternLength; j++) {
    if (j <= maxZ)
        z[j] = Math.min(maxZ - j + 1, z[j - maxZidx])
    while (j + z[j] < patternLength && T[patternLength - 1 - z[j]] === T[patternLength - 1 - (j + z[j])])
        z[j]++
    if (j + z[j] - 1 > maxZ) {
        maxZidx = j
        maxZ = j + z[j] - 1
    }
}

for (let j = patternLength - 1; j > 0; j--)
    suffshift[patternLength - z[j]] = j

r = 0
for (j = 1; j <= patternLength - 1; j++) {
    if (j + z[j] === patternLength) {
        for (; r <= j; r++) {
            if (suffshift[r] === patternLength) {
                suffshift[r] = j
            }
        }
    }
}
positions = new Array()
i = 0
index = 0
while (i <= S.length - patternLength) {
    j = patternLength - 1
    while (j >= 0 && T[j] === S[i + j])
        j--
    if (j < 0) {
        positions[index++] = i + 1
        i += suffshift[0]
    } else {
        stopShift = j - (stopTable[S[i + j]] || -1)
        suffixShift = suffshift[j + 1]
        i += Math.max(stopShift, suffixShift)
    }
}

for (j = 0; j < index; j++)
{
    finish = new Date()
    console.log(positions[j], finish - start)
}

