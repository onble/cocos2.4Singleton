

/**
 * 参考：https://forum.cocos.org/t/topic/170227
 * 饿汉模式
 */
export namespace SingletonF {

    const __Instance__Symbol__ = Symbol("Instance");

    const __Create__Symbol__ = Symbol("Create");

    export function Build<T>(...argvs: T extends (...argvs: infer R) => T ? R : any[]) {

        let instance: any = null;

        return function <Class>(target: new (...argvs: any[]) => Class) {

            if (!target[__Create__Symbol__]) {

                target[__Create__Symbol__] = () => {

                    return (instance = new target(...argvs));

                };

            }

            if (!target[__Instance__Symbol__]) {

                target[__Instance__Symbol__] = () => {

                    return instance ?? target[__Create__Symbol__]();

                };

            }

        };

    }

    export function Instance<T>(type: { prototype: T }): T {

        return type[__Instance__Symbol__]?.();

    }
}

