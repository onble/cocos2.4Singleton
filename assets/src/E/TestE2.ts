import { singletonE } from "./SingletonE";
import { TestE } from "./TestE";

@singletonE
export class TestE2 extends TestE {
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