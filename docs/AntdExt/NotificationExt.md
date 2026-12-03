---
title: NotificationExt
toc: menu
---

# NotificationExt

`notificationExt` 基于 antd `notification` 增加了 antd-ext 主题外壳和默认确认按钮能力。

在 `ConfigProviderExt themeExt` 作用域内，`notificationExt.useNotification()` 返回的 api 会启用项目扩展样式和默认业务图标。

## 基础用法

<code src="../../packages/antd-ext/examples/NotificationExt/hooks.tsx"></code>

## API

### notificationExt.useNotification()

`notificationExt.useNotification()` 返回的 notification 方法除下列扩展属性外，其余配置与 antd `ArgsProps` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 局部指定 antd-ext 主题，优先级高于 `useNotification()` 所在上下文主题 | `'hermes' \| 'zeus'` | - |
| needBtn | 是否展示“我知道了”按钮；按钮点击后关闭当前通知，传入 `key` 时按该 `key` 关闭 | `boolean` | `false` |

## 注意事项

- 使用 `notificationExt.useNotification()` 时，`contextHolder` 必须渲染在对应 `ConfigProviderExt themeExt` 作用域内。
- 业务函数需要触发通知时，把 `notificationExt.useNotification()` 返回的 api 传入后直接调用 `api.success()`、`api.info()` 等方法即可。
- `actions` 使用 antd v6 原生字段；当同时传入 `actions` 和 `needBtn` 时，优先使用业务传入的 `actions`。
- `notificationExt` 不提供 `success/info/warning/error/open` 直接静态包装。需要 antd 原生静态调用时，使用包中 re-export 的 antd `notification`；该调用无法读取 `ConfigProviderExt` context，也不会启用 antd-ext 主题外壳。
