import { MyManager } from "./TestI";
import { MyUIManagerCom } from "./TestI2";




const { ccclass, property } = cc._decorator;

@ccclass
export class UseI extends cc.Component {
    public onLoad(): void {
        const manager = MyManager.instance;
        manager.doSomething();
        console.log(manager.id)

        const manager2 = MyUIManagerCom.instance;
        manager2.doSomethingCom();
        manager2.id2 = '789';
        console.log(manager2.id2)
    }
}
