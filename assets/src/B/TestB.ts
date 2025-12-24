import { BaseSigleton } from "./SingeletonB";

export class TestB extends BaseSigleton {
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