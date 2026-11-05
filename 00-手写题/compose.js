// compose 函数组合:compose(f, g, h)(x) === f(g(h(x)))

function compose(...fns) {
    return function (x) {
        return fns.reduceRight((acc,fn) => fn(acc),x)
    }
}
