export function singletonE<T>(target: new () => T) {
    let instance: T | null = null;
    Object.defineProperty(target, 'getInstance', {
        value: (): T => {
            return instance || (instance = new target());
        },
    });
    return target;
};

export namespace singletonE {
    export function get<T>(constructor: new (...args: any[]) => T): T {
        // TODO: check here
        return (constructor as any).getInstance();
    }
}