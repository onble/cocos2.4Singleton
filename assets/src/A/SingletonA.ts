/**
 * 创建一个单例模式的基类
 * @template E 单例类的类型参数
 * @returns {Class} 返回一个单例模式的类，包含静态的 `inst` 属性用于获取单例实例
 * @description 该函数返回一个类，该类实现了单例模式，通过静态属性 `inst` 访问唯一实例
 * @note 继承该类的子类必须将构造函数设为 protected 或 private 以确保单例模式
 * 参考:https://forum.cocos.org/t/typescript/97553
 */
export function Singleton<E>() {
    class SingletonE {
        protected constructor() { }
        private static _inst: SingletonE = null;
        public static get inst(): E {
            if (SingletonE._inst == null) {
                SingletonE._inst = new this();
            }
            return SingletonE._inst as E;
        }
    }

    return SingletonE;
}

