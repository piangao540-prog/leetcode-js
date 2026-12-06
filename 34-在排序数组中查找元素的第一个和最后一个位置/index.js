// 34. 在排序数组中查找元素的第一个和最后一个位置
// 考点:二分边界
// 难度:Medium

// 题目:nums 升序,找出 target 出现的第一个和最后一个下标,不存在返回 [-1, -1]
// 要求:必须 O(log n)

// 思路:两次 lowerBound(第一个 >= x 的下标,相等时继续往左压);first = lowerBound(target),last = lowerBound(target+1)-1;first > last 说明不存在

// 复杂度:时间 O(log n),空间 O(1)

var lowerBound = function (nums, x) {
    const n = nums.length
    let right = n - 1, left = 0
    while (left <= right) {
        const mid = Math.floor((right + left) / 2)

        if (x <= nums[mid]) {
            right = mid - 1
        } else {
            left = mid + 1
        }
    }
    return left
}


var searchRange = function (nums, target) {
    const first = lowerBound(nums, target)
    const last = lowerBound(nums, target + 1) - 1
    if (first > last) {
        return [-1, -1]
    } else {
        return [first, last]
    }
};