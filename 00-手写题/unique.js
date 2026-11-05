// 手写数组去重

function unique(arr) {
    return [...new Set(arr)]
}

function unique2(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index)
}
