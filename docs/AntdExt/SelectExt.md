---
title: SelectExt
toc: menu
---

# SelectExt

`SelectExt` 基于 antd `Select` 封装，扩展了多选 checkbox 样式、选项 tooltip 溢出展示、搜索默认配置、线框模式和主题支持。

## 基础用法

<code src="../../packages/antd-ext/examples/SelectExt/basic.tsx"></code>

## 线框模式

<code src="../../packages/antd-ext/examples/SelectExt/outline.tsx"></code>

## 多选 Checkbox 样式

<code src="../../packages/antd-ext/examples/SelectExt/multipleCheckbox.tsx"></code>

## API

在 antd `Select` 的基础上新增以下属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 局部指定 antd-ext 主题；不传时继承 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |
| outline | 启用线框模式 | `boolean` | - |
| label | 线框模式标签文字 | `string` | - |
| isRequired | 线框模式必填标记；未传时回退到 `aria-required="true"` | `boolean` | - |
| multipleCheckbox | 多选时使用 checkbox 样式 | `boolean` | - |
| tooltip | 选项 tooltip 配置，透传给内部 `Typography.Paragraph` 的 `ellipsis.tooltip` | `TooltipProps` | - |
| showSearch | 搜索配置；对象形式时可覆盖默认 `filterOption` 和 `optionFilterProp` | `boolean \| { searchValue?: string; filterOption?: ...; optionFilterProp?: string }` | - |
