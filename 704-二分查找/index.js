// 704. 二分查找
// 考点:二分
// 难度:Easy

// 题目:nums 升序,找到 target 返回下标,找不到返回 -1

// 思路:

// 复杂度:

var search = function (nums, target) {
    let left = 0
    let right = nums.length - 1

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)
        if (target === nums[mid]) return mid

        if (target > nums[mid]) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }
    return -1
};
