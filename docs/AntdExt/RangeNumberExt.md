---
title: RangeNumberExt
toc: menu
---

# RangeNumberExt

`RangeNumberExt` 是一个双端数值范围输入组件，基于两个 `InputNumber` 组合实现，支持 blur 后自动排序、Form.Item 状态集成、线框模式和主题扩展。

## 基础用法

<code src="../../packages/antd-ext/examples/RangeNumberExt/basic.tsx"></code>

## 线框模式

<code src="../../packages/antd-ext/examples/RangeNumberExt/outline.tsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 受控值 | `RangeNumberVal` | - |
| onChange | 值变化回调，blur 触发排序时也会触发 | `(val: RangeNumberVal) => void` | - |
| placeholder | 前后输入框占位文本 | `[string, string]` | - |
| disabled | 禁用 | `boolean` | `false` |
| variant | 边框形态 | `'outlined' \| 'borderless'` | `'outlined'` |
| className | 根节点 className | `string` | - |
| beforeInputNumberProps | 前端 `InputNumber` 额外属性，不含 `value / defaultValue / onChange / onBlur / disabled / placeholder / variant / styles` | `RangeNumberInputProps` | - |
| afterInputNumberProps | 后端 `InputNumber` 额外属性，不含 `value / defaultValue / onChange / onBlur / disabled / placeholder / variant / styles` | `RangeNumberInputProps` | - |
| theme | 局部指定 antd-ext 主题；不传时继承 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |
| outline | 启用线框模式，输入框以带标签的描边容器呈现 | `boolean` | - |
| label | 线框模式标签文字 | `string` | - |
| isRequired | 线框模式是否显示必填标记；未传时回退到 `aria-required="true"` | `boolean` | - |

### 类型

```ts
type RangeNumberVal = [number | null, number | null];
```
