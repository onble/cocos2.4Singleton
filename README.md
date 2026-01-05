# Cocos Singleton Library

一个专为Cocos Creator设计的类型安全单例模式实现库，提供多种单例创建方式，支持继承和多态。

## 📖 简介

本库提供了高级的单例模式实现方案，特别针对Cocos Creator游戏引擎优化，具有以下特点：

- **类型安全**：完整的TypeScript泛型支持
- **惰性加载**：实例在首次访问时创建
- **继承友好**：支持从任意基类继承的单例
- **游戏引擎集成**：预留Cocos引擎重置事件处理

## 🚀 快速开始

### 安装

直接将 `assets/src/` 目录下的单例实现文件复制到你的Cocos Creator项目中。

### 基础用法

```typescript
import { CCSingleton } from "./H/SingletonH";

export class GameManager extends CCSingleton<GameManager>().base {
    public initialize() {
        console.log("游戏管理器初始化");
    }
    
    public getPlayerData() {
        // 获取玩家数据逻辑
    }
}

// 使用单例
const manager = GameManager.inst;
manager.initialize();
```

### 继承用法

```typescript
import { CCSingleton } from "./H/SingletonH";

export class EventTarget {
    emit(event: string, ...args: any[]) {
        console.log(event, ...args);
    }
}

export class EventCenter extends CCSingleton<EventCenter>().from(EventTarget) {
    // 既具备单例特性，又继承自EventTarget
}

// 使用继承单例
const eventCenter = EventCenter.inst;
eventCenter.emit("player_move", {x: 100, y: 200});
```

## 📚 实现版本

本库提供了多种单例实现方式，位于不同目录：

- **A/**: 基础单例实现
- **B/**: 简化版单例
- **C/**: 类装饰器方式
- **D/**: 静态属性方式
- **E/**: 高级特性实现
- **F/**: 完整功能版本
- **G/**: 游戏专用优化
- **H/**: 推荐使用版本（最新）
- **I/**: 组件集成版本

### 推荐使用 H/ 目录下的实现

```typescript
// 使用推荐的H版本
import { CCSingleton } from "./H/SingletonH";
import { XXXMgr, EventCenter } from "./H/TestH";

// 基础单例
const mgr = XXXMgr.inst;
mgr.hello(); // 输出: "hello, world!"

// 继承单例
const eventCenter = EventCenter.inst;
eventCenter.emit("custom_event", "data");
```

## 🎯 使用场景

### 游戏管理器类
```typescript
export class AudioManager extends CCSingleton<AudioManager>().base {
    playBackgroundMusic() {
        // 背景音乐播放逻辑
    }
}
```

### 配置管理
```typescript
export class ConfigManager extends CCSingleton<ConfigManager>().base {
    private config: GameConfig;
    
    getGameConfig(): GameConfig {
        return this.config;
    }
}
```

### 服务定位器
```typescript
export class ServiceLocator extends CCSingleton<ServiceLocator>().base {
    private services = new Map<string, any>();
    
    registerService(name: string, service: any) {
        this.services.set(name, service);
    }
    
    getService<T>(name: string): T {
        return this.services.get(name);
    }
}
```

## 🔧 技术特性

### 类型安全
```typescript
// 完整的泛型类型推断
class MyManager extends CCSingleton<MyManager>().base {
    // TypeScript能正确推断this类型
}
```

### 惰性加载
```typescript
// 实例在首次访问时创建，避免不必要的内存占用
const instance = MyManager.inst; // 此时才创建实例
```

### 属性保护
```typescript
// 单例实例被设置为不可写，确保唯一性
Reflect.defineProperty(target, key, {
    value: instance,
    writable: false, // 防止意外修改
    configurable: true,
    enumerable: true
});
```

## 🐛 故障排除

### 常见问题

1. **TypeScript编译错误**
   - 确保项目中已启用TypeScript支持
   - 检查tsconfig.json配置

2. **单例实例为undefined**
   - 检查creator函数是否正确返回实例
   - 确认单例类没有被意外实例化

3. **继承功能异常**
   - 确保基类构造函数参数正确传递
   - 检查基类是否正确定义

## 🤝 贡献

欢迎提交Issue和Pull Request来改进这个库！

## 📄 许可证

本项目基于MIT许可证开源 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

感谢Cocos Creator社区提供的灵感和支持。