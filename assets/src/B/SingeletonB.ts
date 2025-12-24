
/**
 * 单例基类
 * 参考:https://forum.cocos.org/t/typescript/97553/22
 */
export class BaseSigleton {
    /**
     * 获取当前类的单例实例
     * @template T 泛型类型，表示单例类的类型
     * @this {new () => T} 构造函数类型，用于创建单例实例
     * @returns {T} 当前类的单例实例
     */
    static i<T extends {}>(this: new () => T): T {
        if (!(<any>this)._i) {
            (<any>this)._i = new this();
        }
        return (<any>this)._i;
    }
    private static _i;
}