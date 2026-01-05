import { EventCenter, XXXMgr } from "./TestH";



const { ccclass, property } = cc._decorator;

@ccclass
export class UseH extends cc.Component {
    public onLoad(): void {
        XXXMgr.inst.hello();
        XXXMgr.inst.prop = '456';
        EventCenter.inst.emit("test");
        EventCenter.inst.abc = '789';
    }
}
