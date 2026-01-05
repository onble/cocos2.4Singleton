import { SingletonF } from "./SingletonF";
import { TestF } from "./TestF";


const { ccclass, property } = cc._decorator;

@ccclass
export class UseF extends cc.Component {
    public onLoad(): void {
        SingletonF.Instance(TestF).abc;
        SingletonF.Instance(TestF).cocos()
    }
}
