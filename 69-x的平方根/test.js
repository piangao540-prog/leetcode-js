// 自测:node "69-x的平方根/test.js"

const fs = require('fs')
const path = require('path')

const src = fs.readFileSync(path.join(__dirname, 'index.js'), 'utf8')
const mySqrt = new Function(src + '\nreturn mySqrt')()

// 参考实现:直接开根号,慢不慢无所谓,一定对
const ref = (x) => Math.floor(Math.sqrt(x))

// 固定用例
const fixed = [
    [0, 0],
    [1, 1],
    [2, 1],
    [3, 1],
    [4, 2],
    [8, 2],
    [9, 3],
    [15, 3],
    [16, 4],
    [1000000, 1000],
    [2147395599, 46339],
    [2147483647, 46340],
]
for (const [x, want] of fixed) {
    const got = mySqrt(x)
    const ok = got === want
    console.log(`${ok ? '✅' : '❌'} x=${x} → ${got} 期望 ${want}`)
}

// 随机对拍:一半小数字,一半接近题目上限
let bad = 0
for (let t = 0; t < 20000; t++) {
    const x = t % 2 === 0
        ? Math.floor(Math.random() * 10000)
        : Math.floor(Math.random() * 2147483648)
    const got = mySqrt(x)
    const want = ref(x)
    if (got !== want) {
        bad++
        if (bad <= 5) console.log(`❌ 随机 x=${x} 得到 ${got} 期望 ${want}`)
    }
}
console.log(bad === 0 ? '✅ 随机 20000 组全部通过' : `❌ ${bad} 组不一致`)
