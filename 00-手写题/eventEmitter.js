// 手写发布订阅 EventEmitter
// 场景:组件间解耦通信(不用 vuex/pinia 的轻量方案)
// 核心:

// 复杂度:

// 注意:

class EventEmitter {
    constructor() {
        this.events = {}
    }

    on(event, callback) {
        if (!this.events[event]) {
            this.events[event] = []
        }
        this.events[event].push(callback)
    }

    emit(event, ...args) {
        // 触发:把 args 原样传给每个回调
        const list = this.events[event]
        if(!list) return
        list.forEach(callback => callback(...args))
    }

    off(event, callback) {
        // 取消订阅:只删这一个回调,不影响同事件的其他回调
        const list = this.events[event]
        if (!list) return
        const i = list.indexOf(callback)
        if(i !== -1) list.splice(i,1)
    }
}

// 自测
const emitter = new EventEmitter()
const fn = (a, b) => console.log('收到', a, b)
emitter.on('msg', fn)
emitter.emit('msg', 1, 2)   // 收到 1 2
emitter.off('msg', fn)
emitter.emit('msg', 3, 4)   // 不该输出
