---
title: InputExt
toc: menu
---

# InputExt

`InputExt` 基于 antd `Input` 封装，默认关闭浏览器自动填充，并提供线框模式与 antd-ext 主题能力。

## 基础用法

<code src="../../packages/antd-ext/examples/InputExt/basic.tsx"></code>

## 子组件

<code src="../../packages/antd-ext/examples/InputExt/subcomponents.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `Input` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| outline | 使用 antd-ext 线框模式展示输入框和标签 | `boolean` | `false` |
| label | 线框模式内的标签文本 | `string` | - |
| isRequired | 线框模式内标签是否显示必填标记 | `boolean` | - |
| theme | 局部指定 antd-ext 主题，优先级高于外层 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |

`InputExt.Search`、`InputExt.Password`、`InputExt.TextArea` 支持同样的扩展属性。

