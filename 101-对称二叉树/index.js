// 101. 对称二叉树
// 考点:二叉树 / 递归
// 难度:Easy

// 题目:判断二叉树是否轴对称(左右镜像)
// 示例:[1,2,2,3,4,4,3] → true
// 节点结构:{ val, left, right }

// 思路:

// 复杂度:

var isSymmetric = function (root) {
    if (!root) return true
    return check(root.left, root.right)
};

// 比较两个节点是否镜像
function check(a, b) {
    if (!a && !b) return true
    if (!a || !b) return false
    if (a.val !== b.val) return false
    return check(a.left, b.right) && check(a.right, b.left)
}
