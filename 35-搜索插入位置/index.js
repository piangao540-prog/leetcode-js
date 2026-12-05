// 35. 搜索插入位置
// 考点:二分
// 难度:Easy

// 题目:nums 升序(可能有重复),target 存在就返回下标,不存在就返回它该插入的位置
// 要求:必须 O(log n)

// 思路:二分;循环结束时 left 指向第一个 >= target 的元素,查无此数时它就是插入位置

// 复杂度:时间 O(log n),空间 O(1)

var searchInsert = function (nums, target) {
    let n = nums.length
    let left = 0
    let right = n - 1

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)
        if (target === nums[mid]) return mid

        if (target > nums[mid]) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }
    return left
};
