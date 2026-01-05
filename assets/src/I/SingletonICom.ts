

/**
 * 组件单例基类
 * 
 * @example
 * ```typescript
 * class MyUIManager extends SingletonComBase<MyUIManager>() {
 *     public doSomething(): void {
 *         // 你的实现
 *     }
 * }
 * 
 * // 使用
 * const manager = MyUIManager.instance;
 * manager.doSomething();
 * ```
 */
export function SingletonComBase<T>() {
    class SingletonComClass extends cc.Component {
        private static _instance: SingletonComClass = null;

        public static get instance(): T {
            if (this._instance == null) {
                const node = new cc.Node();
                node.name = this.name;
                node.parent = cc.director.getScene();
                cc.game.addPersistRootNode(node);
                this._instance = node.addComponent(this);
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
            if (this._instance) {
                this._instance.node.destroy();
                this._instance = null;
            }
        }
    }
    return SingletonComClass;
}