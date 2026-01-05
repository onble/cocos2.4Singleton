import { SingletonF } from "./SingletonF";

@SingletonF.Build()
export class TestF {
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