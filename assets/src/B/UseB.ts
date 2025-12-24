import { TestB } from "./TestB";


const { ccclass, property } = cc._decorator;

@ccclass
export class UseB extends cc.Component {
    public onLoad() {
        TestB.i().cocos();
        TestB.i().abc;
    }
}
