import { TestD } from "./TestD";



const { ccclass, property } = cc._decorator;

@ccclass
export class UseD extends cc.Component {
    public onLoad() {
        TestD.Inst.abc;
        TestD.Inst.cocos()
    }
}
