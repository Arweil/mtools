---
title: DrawerExt
toc: menu
---

# DrawerExt

`DrawerExt` 基于 antd `Drawer` 封装，默认提供底部取消、确认按钮；关闭图标、遮罩关闭和取消按钮均触发 antd 原生 `onClose`。

## 基础用法

<code src="../../packages/antd-ext/examples/DrawerExt/basic.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `Drawer` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| cancelText | 取消按钮文案 | `string` | antd 当前语言包的取消文案 |
| cancelButtonProps | 取消按钮属性，不包含 `onClick` | `Omit<ButtonExtProps, 'onClick'>` | - |
| okText | 确认按钮文案 | `string` | antd 当前语言包的确认文案 |
| okButtonProps | 确认按钮属性，不包含 `onClick` | `Omit<ButtonExtProps, 'onClick'>` | - |
| onOk | 点击确认按钮时触发 | `() => void` | - |
| theme | 局部指定 antd-ext 主题，优先级高于外层 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |

