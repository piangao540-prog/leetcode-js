// 226. 翻转二叉树
// 考点:二叉树 / 递归
// 难度:Easy

// 题目:每个节点的左右子树互换
// 示例:[4,2,7,1,3,6,9] → [4,7,2,9,6,3,1]
// 节点结构:{ val, left, right }

// 思路:

// 复杂度:

var invertTree = function (root) {
    if(!root) return null

    const i = root.left
    root.left = root.right
    root.right = i

    invertTree(root.left)
    invertTree(root.right)


    return root
};
