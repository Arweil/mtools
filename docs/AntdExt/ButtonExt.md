---
title: ButtonExt
toc: menu
---

# ButtonExt

`ButtonExt` 基于 antd `Button` 封装，补充异步点击 loading 与点击防抖能力。

## 基础用法

<code src="../../packages/antd-ext/examples/ButtonExt/basic.tsx"></code>

## 异步点击

<code src="../../packages/antd-ext/examples/ButtonExt/async.tsx"></code>

## 点击防抖

<code src="../../packages/antd-ext/examples/ButtonExt/debounce.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `Button` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| isAsyncClick | 开启后，点击时由组件自动维护 loading 状态；适用于返回 Promise 的 `onClick` | `boolean` | `false` |
| debounce | 对 `onClick` 做防抖处理；传 `true` 时使用 300ms，传数字时使用该数字作为延迟毫秒数 | `boolean \| number` | `false` |
| theme | 局部指定 antd-ext 主题，优先级高于外层 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |

## 注意事项

- 开启 `isAsyncClick` 后，按钮的 `loading` 由组件内部状态接管；未开启时，`loading` 按 antd 原生属性透传。
- `isAsyncClick` 需要配合返回 Promise 的 `onClick` 使用，否则 loading 状态会立即结束。
