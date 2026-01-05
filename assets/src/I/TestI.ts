import { SingletonBase } from "./SingletonI";

export class MyManager extends SingletonBase<MyManager>() {

    /**
     * 管理器标识
     */
    public id = 'singleI';

    /**
     * 执行特定操作并输出当前实例的ID作为警告信息
     * @returns {void} 无返回值
     */
    public doSomething(): void {
        console.warn(this.id)
    }
}