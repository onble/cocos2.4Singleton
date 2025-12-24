
/**
 * 单例类
 * 参考:https://forum.cocos.org/t/muzzik/96045/2
 */
export class SingletonClass {
    /**
     * 类的构造函数，用于初始化实例
     */
    public constructor() { }

    /**
     * 获取类的单例实例，如果实例不存在则创建新实例
     * @param {...any} param - 传递给构造函数的参数
     * @returns {any} 类的单例实例
     */
    public static getSingleInstance(...param: any[]): any {
        let Class: any = this;
        if (!Class._instance) {
            Class._instance = new Class(...param);
        }
        return Class._instance;
    }
}