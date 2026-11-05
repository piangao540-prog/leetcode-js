// 739. 每日温度
// 考点:栈 / 单调栈
// 难度:Medium

// 题目:temperatures[i] 是第 i 天的温度,返回 answer,answer[i] = 后面第一个更高温出现在几天后;没有就 0
// 示例:[73,74,75,71,69,72,76,73] → [1,1,4,2,1,1,0,0]

// 思路:
// 复杂度:

var dailyTemperatures = function (temperatures) {
    const n = temperatures.length
    const answer = new Array(n).fill(0)
    const stack = []

    for(let i = 0; i < n; i++){
        while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]){
            const prev = stack.pop()
            answer[prev] = i - prev
        }
        stack.push(i)
    }
    return answer
};
