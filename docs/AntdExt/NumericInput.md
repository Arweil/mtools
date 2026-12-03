---
title: NumericInput
toc: menu
---

# NumericInput

`NumericInput` 基于 antd `Input` 封装，专用于数字输入。支持千分位格式化、小数精度控制、失焦自动补齐，以及 antd-ext 线框模式与主题能力。

`value`、`defaultValue` 和 `onChange` 均为 `string` 类型，保留输入过程中的小数点、尾随 0 和大数字文本，不使用 antd `InputNumber` 的 number 值语义。

## 基础用法

<code src="../../packages/antd-ext/examples/NumericInput/basic.tsx"></code>

## 线框模式

<code src="../../packages/antd-ext/examples/NumericInput/outline.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `Input` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| needThousandths | 整数部分千分位格式化 | `boolean` | `false` |
| precision | 小数位可输入的精度，超出部分无法输入 | `number` | - |
| autoFix | 失焦时自动补齐小数位到 `precision` 指定精度 | `boolean` | `false` |
| outline | 使用 antd-ext 线框模式展示输入框和标签 | `boolean` | `false` |
| label | 线框模式内的标签文本 | `string` | - |
| isRequired | 线框模式内标签是否显示必填标记 | `boolean` | - |
| theme | 局部指定 antd-ext 主题，优先级高于外层 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |

## 注意事项

- `value`、`defaultValue`、`onChange` 均为 `string` 语义。千分位格式化时，`onChange` 返回的是去除逗号的原始数字字符串，显示值保留逗号。
- `autoFix` 依赖 `precision`，未设置 `precision` 时不生效。
