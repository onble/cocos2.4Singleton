import { SingletonComBase } from "./SingletonICom";

export class MyUIManagerCom extends SingletonComBase<MyUIManagerCom>() {
    /**
     * 组件ID
     */
    public id2 = '456';
    /**
     * 执行与组件相关的操作
     * @warning 会输出当前实例的id2属性到控制台
     */
    public doSomethingCom(): void {
        console.warn(this.id2)
    }
}