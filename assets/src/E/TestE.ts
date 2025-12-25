import { singletonE } from "./SingletonE";

@singletonE
export class TestE {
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

    public name = 'foo';
}