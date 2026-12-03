---
title: RadioGroupExt
toc: menu
---

# RadioGroupExt

`RadioGroupExt` 基于 antd `Radio.Group` 封装，在 `optionType="button"` 时补充主题样式扩展。

## 基础用法

<code src="../../packages/antd-ext/examples/RadioGroupExt/basic.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `Radio.Group` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 局部指定 antd-ext 主题，优先级高于外层 `ConfigProviderExt themeExt`；不传 `optionType="button"` 时主题样式不生效 | `'hermes' \| 'zeus'` | - |
