

/**
 * 单例模式
 * 参考：https://forum.cocos.org/t/typescript/97553/33
 */
export class SingletonD {


    protected constructor() { }
    private static inst = null;
    protected static getInstance() {
        this.inst = this.inst || new this();
        return this.inst;
    }
}

