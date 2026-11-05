// 千分位分隔

function format(num) {
    const str = String(num)
    let result = ''
    let count = 0

    for(let i = str.length - 1; i >= 0; i--){
        result = str[i] + result
        count++

        if(count % 3 === 0 && count !== str.length){
            result = ',' + result
        }
    }
    return result
}
