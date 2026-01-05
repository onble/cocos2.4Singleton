import { SingleFunc } from "./SingletonG";



const { ccclass, property } = cc._decorator;

@ccclass
export class UseF extends cc.Component {
    public onLoad(): void {
        const MyClass = SingleFunc(class ATest {
            /**
             * 属性
             */
            public abc = 2;
            /**
             * 返回固定的字符串"cocos2"
             * @returns {string} 固定字符串"cocos2"
             */
            public cocos(): string {
                return "cocos2";
            }
            /**
             * 测试
             */
            public static test = `test`;

            public name = 'Gfoo';
        })
        MyClass.Ins().cocos();

        console.log(MyClass.Ins().name);// Gfoo
        MyClass.Ins().name = 'Gbar';
        console.log(MyClass.Ins().name);// Gbar
    }
}
