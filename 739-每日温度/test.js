// 自测模板:以后每道题都可以照这个改
// 运行:node "739-每日温度/test.js"

const fs = require('fs')
const path = require('path')

// 1. 把 index.js 里的函数取出来(文件里没写 module.exports,所以用 new Function)
const src = fs.readFileSync(path.join(__dirname, 'index.js'), 'utf8')
const dailyTemperatures = new Function(src + '\nreturn dailyTemperatures')()

// 2. 参考实现:暴力双重循环,慢但一定对
function ref(t) {
    const res = []
    for (let i = 0; i < t.length; i++) {
        let d = 0
        for (let j = i + 1; j < t.length; j++) {
            if (t[j] > t[i]) { d = j - i; break }
        }
        res.push(d)
    }
    return res
}

// 3. 固定用例
const fixed = [
    [[73, 74, 75, 71, 69, 72, 76, 73], [1, 1, 4, 2, 1, 1, 0, 0]],
    [[30, 40, 50, 60], [1, 1, 1, 0]],
    [[30, 60, 90], [1, 1, 0]],
    [[90, 80, 70], [0, 0, 0]],
    [[70], [0]],
    [[], []],
]
for (const [input, want] of fixed) {
    const got = dailyTemperatures(input)
    const ok = JSON.stringify(got) === JSON.stringify(want)
    console.log(`${ok ? '✅' : '❌'} ${JSON.stringify(input)} → ${JSON.stringify(got)} 期望 ${JSON.stringify(want)}`)
}

// 4. 随机对拍:自己写一个"笨但正确"的版本当裁判
let bad = 0
for (let t = 0; t < 20000; t++) {
    const n = Math.floor(Math.random() * 10)
    const input = Array.from({ length: n }, () => 30 + Math.floor(Math.random() * 70))
    const got = JSON.stringify(dailyTemperatures(input))
    const want = JSON.stringify(ref(input))
    if (got !== want) {
        bad++
        if (bad <= 5) console.log(`❌ 随机 ${JSON.stringify(input)} 得到 ${got} 期望 ${want}`)
    }
}
console.log(bad === 0 ? '✅ 随机 20000 组全部通过' : `❌ ${bad} 组不一致`)
