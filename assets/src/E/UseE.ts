import { singletonE } from "./SingletonE";
import { TestE } from "./TestE";
import { TestE2 } from "./TestE2";

const { ccclass, property } = cc._decorator;

@ccclass
export class UseE extends cc.Component {
    public onLoad() {
        singletonE.get(TestE).abc;
        singletonE.get(TestE).cocos();

        console.log(singletonE.get(TestE).name);// foo
        singletonE.get(TestE).name = 'bar';
        console.log(singletonE.get(TestE).name);// bar
        console.log(singletonE.get(TestE2).name);// foo

    }
}