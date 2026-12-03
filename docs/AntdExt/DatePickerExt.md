---
title: DatePickerExt
toc: menu
---

# DatePickerExt

`DatePickerExt` 基于 antd `DatePicker` 封装，默认宽度为 `100%`，并补充线框模式与 antd-ext 主题能力。

## 基础用法

<code src="../../packages/antd-ext/examples/DatePickerExt/basic.tsx"></code>

## 线框模式

<code src="../../packages/antd-ext/examples/DatePickerExt/outline.tsx"></code>

## Picker 类型

<code src="../../packages/antd-ext/examples/DatePickerExt/variants.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `DatePicker` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| outline | 使用 antd-ext 线框模式展示输入框和标签 | `boolean` | `false` |
| label | 线框模式内的标签文本 | `string` | - |
| isRequired | 线框模式内标签是否显示必填标记 | `boolean` | - |
| theme | 局部指定 antd-ext 主题，优先级高于外层 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |

`DatePickerExt.RangePicker`、`QuarterPicker`、`YearPicker`、`MonthPicker`、`WeekPicker`、`TimePicker` 支持同样的扩展属性。
