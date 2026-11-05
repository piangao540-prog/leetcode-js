// 53. 最大子数组和
// 考点:动态规划 / 贪心
// 难度:Medium

// 题目:找和最大的连续子数组,返回这个和
// 示例:[-2,1,-3,4,-1,2,1,-5,4] → 6 ([4,-1,2,1])

// 思路:

// 复杂度:

var maxSubArray = function (nums) {
    let max = nums[0]
    let cur = nums[0]

    for (let i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i])
        max = Math.max(max, cur)
    }

    return max
};
