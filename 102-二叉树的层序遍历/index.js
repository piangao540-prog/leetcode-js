// 102. 二叉树的层序遍历
// 考点:队列 / BFS
// 难度:Medium

// 题目:返回逐层的节点值,每一层一个数组
// 示例:[3,9,20,null,null,15,7] → [[3],[9,20],[15,7]]
// 节点结构:{ val, left, right }

// 思路:

// 复杂度:

var levelOrder = function (root) {
    if (!root) return []

    const results = []
    const queue = [root]

    while (queue.length > 0) {
        const n = queue.length
        const lever = []

        for (let i = 0; i < n; i++) {
            const node = queue.shift()
            lever.push(node.val)
            if (node.left) queue.push(node.left)
            if (node.right) queue.push(node.right)
        }
        results.push(lever)
    }
    return results
};
