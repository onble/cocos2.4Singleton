import { SingleFunc } from "./SingletonG";

@SingleFunc
export class TestG {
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