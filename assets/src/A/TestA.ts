import { Singleton } from "./SingletonA";

export class TestA extends Singleton<TestA>() {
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
}