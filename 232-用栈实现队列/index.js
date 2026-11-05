// 232. 用栈实现队列
// 考点:栈 / 队列
// 难度:Easy

// 题目:只用两个栈实现队列
// push(x) 入队 / pop() 出队并返回 / peek() 返回队头 / empty() 是否为空

// 思路:

// 复杂度:

var MyQueue = function () {
    this.in = []
    this.out = []
};

MyQueue.prototype.push = function (x) {
    this.in.push(x)
};

MyQueue.prototype.pop = function () {
    if(this.out.length === 0){
        while(this.in.length > 0){
            this.out.push(this.in.pop())
        }
    }
    return this.out.pop()
};

MyQueue.prototype.peek = function () {
    if (this.out.length === 0) {
        while (this.in.length > 0) {
            this.out.push(this.in.pop())
        }
    }
    return this.out[this.out.length - 1]
};

MyQueue.prototype.empty = function () {
    return this.in.length === 0 && this.out.length === 0
};
