/**
 * 参考:https://forum.cocos.org/t/topic/170227/62
 */


/**
 * 单例基类
 * 
 * @example
 * ```typescript
 * class MyManager extends SingletonBase<MyManager>() {
 *     public doSomething(): void {
 *         // 你的实现
 *     }
 * }
 * 
 * // 使用
 * const manager = MyManager.instance;
 * manager.doSomething();
 * ```
 */
export function SingletonBase<T>() {
    class SingletonClass {
        private static _instance: SingletonClass = null;

        protected constructor() {
            const constructor = this.constructor as typeof SingletonClass;
            if (constructor._instance) {
                throw new Error(`${constructor.name} 是单例类，请使用 instance 获取实例`);
            }
        }

        public static get instance(): T {
            if (this._instance == null) {
                this._instance = new this();
            }
            return this._instance as T;
        }

        /**
         * 检查单例实例是否存在
         */
        public static get isInitialized(): boolean {
            return this._instance != null;
        }

        /**
         * 销毁单例实例
         */
        public static release(): void {
            this._instance = null;
        }
    }

    return SingletonClass;
}