import { SingletonClass } from "./SingtonClass";


export class TestC extends SingletonClass {
    /**
     * 属性
     */
    public abc = 0;
    /**
     * 方法
     */
    public cocos(): string {
        return "cocos";
    }

    public static get TestCManager(): TestC {
        return TestC.getSingleInstance();
    }
}