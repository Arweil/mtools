---
title: ConfigProviderExt
toc: menu
---

# ConfigProviderExt

`ConfigProviderExt` 基于 antd `ConfigProvider` 封装，负责向 antd-ext 组件注入全局主题、主题 token 和 antd 原生配置。

## 全局主题

<code src="../../packages/antd-ext/examples/ConfigProviderExt/theme.tsx"></code>

## Token 覆盖

<code src="../../packages/antd-ext/examples/ConfigProviderExt/token.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `ConfigProvider` 保持一致。

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| themeExt | 指定 antd-ext 全局主题 | `'hermes' \| 'zeus'` | - | 0.0.1-alpha.0 |
| tokenExt | 覆盖当前自定义主题的部分 token；仅在存在 `themeExt` 或组件局部 `theme` 时生效 | `Partial<ThemeColor>` | - | 2.0.0-alpha.1 |

## 主题关系

1. `themeExt` 只支持 `hermes` 和 `zeus` 两套 antd-ext 主题。
2. 组件局部 `theme` 的优先级高于外层 `ConfigProviderExt themeExt`。
3. `tokenExt` 会合并到当前选中的 antd-ext 主题 token 上；没有选中 antd-ext 主题时不生效。
4. 不传 `themeExt` 时不启用 antd-ext 主题；内层 `ConfigProviderExt` 不传 `themeExt` 时，会退出外层 antd-ext 主题。
