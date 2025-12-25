import { SingletonD } from "./SingletonD";



export class TestD extends SingletonD {
    public static get Inst(): TestD { return this.getInstance() }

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