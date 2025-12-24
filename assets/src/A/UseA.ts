import { TestA } from "./TestA";

const { ccclass, property } = cc._decorator;

@ccclass
export class UseA extends cc.Component {
    public onLoad() {
        TestA.inst.abc;
        TestA.inst.cocos();
    }
}
