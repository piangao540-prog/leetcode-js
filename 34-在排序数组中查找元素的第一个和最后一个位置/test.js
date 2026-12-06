// 自测:node "34-在排序数组中查找元素的第一个和最后一个位置/test.js"

const fs = require('fs')
const path = require('path')

const src = fs.readFileSync(path.join(__dirname, 'index.js'), 'utf8')
const searchRange = new Function(src + '\nreturn searchRange')()

// 参考实现:线性扫,慢但一定对
function ref(nums, target) {
    let first = -1
    let last = -1
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) {
            if (first === -1) first = i
            last = i
        }
    }
    return [first, last]
}

// 固定用例
const fixed = [
    [[5, 7, 7, 8, 8, 10], 8, [3, 4]],
    [[5, 7, 7, 8, 8, 10], 6, [-1, -1]],
    [[1], 1, [0, 0]],
    [[1], 0, [-1, -1]],
    [[1], 2, [-1, -1]],
    [[2, 2], 2, [0, 1]],
    [[5, 5, 5], 5, [0, 2]],
    [[5, 5, 5], 4, [-1, -1]],
    [[1, 3], 2, [-1, -1]],
    [[], 0, [-1, -1]],
]
for (const [nums, target, want] of fixed) {
    const got = searchRange(nums.slice(), target)
    const ok = JSON.stringify(got) === JSON.stringify(want)
    console.log(`${ok ? '✅' : '❌'} ${JSON.stringify(nums)} target=${target} → ${JSON.stringify(got)} 期望 ${JSON.stringify(want)}`)
}

// 随机对拍
let bad = 0
for (let t = 0; t < 20000; t++) {
    const n = Math.floor(Math.random() * 13)
    const nums = Array.from({ length: n }, () => Math.floor(Math.random() * 20) - 5).sort((a, b) => a - b)
    const target = Math.floor(Math.random() * 27) - 6
    const got = JSON.stringify(searchRange(nums.slice(), target))
    const want = JSON.stringify(ref(nums, target))
    if (got !== want) {
        bad++
        if (bad <= 5) console.log(`❌ 随机 ${JSON.stringify(nums)} target=${target} 得到 ${got} 期望 ${want}`)
    }
}
console.log(bad === 0 ? '✅ 随机 20000 组全部通过' : `❌ ${bad} 组不一致`)
