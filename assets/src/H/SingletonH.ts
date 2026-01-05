/**
 * 参考:https://forum.cocos.org/t/topic/170227/53
 */

/**
 * 定义单例实例的惰性加载属性
 * @template T 单例实例的类型
 * @param {object} target 目标对象（通常是类或命名空间）
 * @param {string} key 属性名称（通常为"inst"）
 * @param {() => T} creator 实例创建函数
 * @returns {() => T} 获取实例的函数
 */
function instDefine<T>(target: object, key: string, creator: () => T) {
    function getInst() {
        const value = creator();
        if (!value) {
            return value;
        }
        Reflect.defineProperty(target, key, {
            value,
            writable: false,
            configurable: true,
            enumerable: true,
        });
        // cc.director.on(cc.Director.EVENT_RESET, defineGetter);
        return value;
    }

    /**
     * 使用Reflect.defineProperty定义对象的getter属性
     * @param {Object} target - 要定义属性的目标对象
     * @param {string} key - 要定义或修改的属性名称
     * @param {Function} getInst - 作为getter调用的函数
     */
    function defineGetter() {
        Reflect.defineProperty(target, key, {
            get: getInst,
            enumerable: true,
            configurable: true,
        });
    }

    defineGetter();

    return getInst;
}

// 通用构造函数类型：接收任意参数，返回 T 类型的实例
type Constructor<T = any> = new (...args: any[]) => T;

/**
 * 创建Cocos单例类的工厂函数
 * @template T - 单例类的类型
 * @returns {{
 *   base: {
 *     new (): T;
 *     inst: T;
 *   };
 *   from: <B extends Constructor<object>>(
 *     Base: B,
 *     ...args: any[]
 *   ) => {
 *     new (...args: any[]): T;
 *     inst: T;
 *   };
 * }} 
 * 返回包含两种单例创建方式的对象：
 * - base: 创建基础单例类
 * - from: 从指定基类继承创建单例类
 */
export const CCSingleton = <T>() => ({
    /**
     * 获取基础单例类，用于创建单例模式的基类
     * @returns {class} 返回一个基础单例类，包含静态inst属性用于获取单例实例
     * @template T 单例类的类型参数
     * @description 该基类提供单例模式的核心实现，通过静态inst属性访问单例实例
     */
    get base() {
        return class CCSingleton {
            protected constructor() { }

            static get inst() {
                const creator = () => new this() as T;
                const getInst = instDefine(this, 'inst', creator);
                return getInst();
            }
        }
    },

    /**
     * 从指定的基类继承并创建单例类
     * @template B - 基类构造函数类型，必须继承自object
     * @param {B} Base - 要继承的基类
     * @param {...any} args - 传递给构造函数的参数
     * @returns {class} 返回一个继承自Base的单例类，包含静态inst属性获取单例实例
     */
    from<B extends Constructor<object>>(Base: B, ...args: any[]) {
        return class CCSingleton extends Base {
            protected constructor(...args: any[]) { super(...args); }
            static get inst() {
                const creator = () => new this(...args) as T;
                const getInst = instDefine(this, 'inst', creator);
                return getInst();
            }
        }
    },
})