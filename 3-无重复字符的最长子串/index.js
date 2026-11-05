// 3. 无重复字符的最长子串
// 考点:滑动窗口 / 哈希表
// 难度:Medium

// 题目:s 中不含重复字符的最长子串长度
// 示例:"abcabcbb" → 3 ("abc") / "bbbbb" → 1 / "pwwkew" → 3 ("wke")

// 思路:

// 复杂度:

var lengthOfLongestSubstring = function (s) {
    let left = 0, max = 0
    const map = new Map()

    for(let right = 0; right < s.length; right++){
        const i = s[right]
        if(map.has(i) && map.get(i) >= left){
            left = map.get(i) + 1
        }
        map.set(i,right)
        max = Math.max(max,right - left + 1)
    }
    return max
};
