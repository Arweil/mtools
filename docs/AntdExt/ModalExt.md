---
title: ModalExt
toc: menu
---

# ModalExt

`ModalExt` 基于 antd `Modal` 封装。组件本体和 `ModalExt.useModal()` 使用同一套主题扩展结构。

在 `ConfigProviderExt themeExt` 作用域内，`ModalExt` 会启用项目扩展样式、默认业务图标、`icon` 和 `backgroundImg`。

## 主题风格

<code src="../../packages/antd-ext/examples/ModalExt/theme.tsx"></code>

## 静态方法触发主题弹窗

业务侧需要触发 method 弹窗时，在 `ConfigProviderExt` 子树内调用 `ModalExt.useModal()`，再直接调用拿到的 `modal.confirm()` 等方法。

<code src="../../packages/antd-ext/examples/ModalExt/static.tsx"></code>

## API

### ModalExt

除下列扩展属性外，其余属性与 antd `Modal` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| backgroundImg | 弹窗背景，仅在 `themeExt` 作用域内生效 | `React.ReactNode` | - |
| icon | 自定义图标，仅在 `themeExt` 作用域内生效 | `React.ReactNode` | - |

### ModalExt.useModal()

`ModalExt.useModal()` 返回的 modal 方法除下列扩展属性外，其余配置与 antd `ModalFuncProps` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 弹窗类型，影响默认业务图标 | `'info' \| 'success' \| 'error' \| 'warning' \| 'confirm'` | `'confirm'` |
| backgroundImg | 弹窗背景，仅在 `themeExt` 作用域内生效 | `React.ReactNode` | - |
| icon | 自定义图标；无主题时按 antd `ModalFuncProps` 原生行为处理 | `React.ReactNode` | - |

## 注意事项

- `themeExt` 是 ModalExt 扩展结构的启用条件。没有 `themeExt` 时，`ModalExt` 组件本体会回退到 antd 原生 `Modal`，`icon`、`backgroundImg`、默认业务图标和扩展壳层不会生效。
- 没有 `themeExt` 时，`ModalExt.useModal()` 会回退到 antd 原生 method 行为；`icon` 按 antd `ModalFuncProps` 处理，`backgroundImg` 和 ModalExt 扩展壳层不会生效。
- 使用 `ModalExt.useModal()` 时，`contextHolder` 必须渲染在对应 `ConfigProviderExt themeExt` 作用域内。
- `ModalExt` 不提供 `ModalExt.confirm()`、`ModalExt.info()` 等静态包装。需要触发主题风格 method 弹窗时，在 `ConfigProviderExt` 子树内通过 `ModalExt.useModal()` 获取 modal api，再直接调用 `modal.confirm()` 等方法。
- 直接使用 antd `Modal.confirm()` 无法读取 `ConfigProviderExt` context，也不会支持 `backgroundImg`。
