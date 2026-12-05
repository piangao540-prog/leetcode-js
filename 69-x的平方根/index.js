// 69. x 的平方根
// 考点:二分答案
// 难度:Easy

// 题目:给非负整数 x,返回 sqrt(x) 的整数部分(向下取整),不能用 Math.sqrt
// 示例:8 → 2

// 思路:二分答案;在 [0,x] 里猜 mid,mid*mid <= x 说明可行、往右跳,否则往左退;循环结束 right 是最后一个可行值

// 复杂度:时间 O(log x),空间 O(1)

var mySqrt = function (x) {
    let left = 0, right = x
    while (left <= right) {
        let mid = Math.floor((left + right) / 2)
        if (mid * mid > x) {
            right = mid - 1
        }else{
            left = mid + 1
        }
    }
    return right
};
