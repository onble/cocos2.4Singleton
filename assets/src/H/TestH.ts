import { CCSingleton } from "./SingletonH";

export class XXXMgr extends CCSingleton<XXXMgr>().base {
    /**
     * 输出"hello, world!"到控制台
     */
    hello() {
        console.log("hello, world!");
    }

    /**
     * 属性
     */
    public prop = '123';
}

export class EventTarget {
    emit(event: string, ...args: any[]) {
        console.log(event, ...args);
    }
}


export class EventCenter extends CCSingleton<EventCenter>().from(EventTarget) {
    /**
     * 属性
     */
    public abc = '123';
}

