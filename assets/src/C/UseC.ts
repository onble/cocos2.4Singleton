import { TestC } from "./TestC";



const { ccclass, property } = cc._decorator;

@ccclass
export class UseC extends cc.Component {
    public onLoad(): void {
        TestC.TestCManager.abc;
        TestC.TestCManager.cocos();
    }
}
