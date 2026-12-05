// 自测:node "35-搜索插入位置/test.js"

const fs = require('fs')
const path = require('path')

const src = fs.readFileSync(path.join(__dirname, 'index.js'), 'utf8')
const searchInsert = new Function(src + '\nreturn searchInsert')()

// 参考实现:线性扫,慢但一定对
function ref(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] >= target) return i
    }
    return nums.length
}

// 题目只要求"目标存在就返回下标",有重复时任意一个都算对
function valid(nums, target, got) {
    if (nums.includes(target)) return nums[got] === target
    return got === ref(nums, target)
}

// 固定用例
const fixed = [
    [[1, 3, 5, 6], 5],
    [[1, 3, 5, 6], 2],
    [[1, 3, 5, 6], 7],
    [[1, 3, 5, 6], 0],
    [[1], 0],
    [[1], 1],
    [[1], 2],
    [[1, 1, 1], 1],
    [[1, 1, 1], 0],
    [[1, 1, 1], 2],
    [[], 0],
]
for (const [nums, target] of fixed) {
    const got = searchInsert(nums.slice(), target)
    const ok = valid(nums, target, got)
    const want = nums.includes(target) ? '任一等于 target 的下标' : String(ref(nums, target))
    console.log(`${ok ? '✅' : '❌'} ${JSON.stringify(nums)} target=${target} → ${got} 期望 ${want}`)
}

// 随机对拍
let bad = 0
for (let t = 0; t < 20000; t++) {
    const n = Math.floor(Math.random() * 13)
    const nums = Array.from({ length: n }, () => Math.floor(Math.random() * 20) - 5).sort((a, b) => a - b)
    const target = Math.floor(Math.random() * 27) - 6
    const got = searchInsert(nums.slice(), target)
    if (!valid(nums, target, got)) {
        bad++
        if (bad <= 5) {
            const want = nums.includes(target) ? '任一等于 target 的下标' : String(ref(nums, target))
            console.log(`❌ 随机 ${JSON.stringify(nums)} target=${target} 得到 ${got} 期望 ${want}`)
        }
    }
}
console.log(bad === 0 ? '✅ 随机 20000 组全部通过' : `❌ ${bad} 组不一致`)
