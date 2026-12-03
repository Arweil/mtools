---
title: TableExt
toc: menu
---

# TableExt

`TableExt` 基于 antd `Table` 封装，提供首屏骨架屏（覆盖表头、单元格与 summary）、单元格多行省略 tooltip、空态文案与 antd-ext 主题等业务默认。

> 分页默认行为：总条数超过首页尺寸时显示分页器，否则隐藏；`pagination: false` 关闭分页。

## 基础用法

通过 `ConfigProviderExt` 的 `themeExt` 全局配置主题，`TableExt` 继承全局主题，切换查看 hermes / zeus / 无主题 的样式差异。

<code src="../../packages/antd-ext/examples/TableExt/basic.tsx"></code>

## 前端分页

传入全量数据，TableExt 自动分页：总条数超过首页尺寸时显示分页器（含"共 N 条数据"文案），否则隐藏。

<code src="../../packages/antd-ext/examples/TableExt/pagination.tsx"></code>

## 骨架屏

`useSkeleton` 在首次加载且无数据时展示骨架行（覆盖表头与单元格）；点"重新加载"可重新查看首屏骨架效果。

<code src="../../packages/antd-ext/examples/TableExt/skeleton.tsx"></code>

## 单元格省略与 tooltip

`cellEllipsisRows` 控制单元格省略行数（antd 原生仅支持单行），超出后省略并 hover 展示 tooltip；`tdTooltip` 可配置该 tooltip。

<code src="../../packages/antd-ext/examples/TableExt/ellipsis.tsx"></code>

## 空态

`useEmpty` 在无数据时展示独立空态样式（不含表头），`emptyDesc` 自定义文案。

<code src="../../packages/antd-ext/examples/TableExt/empty.tsx"></code>

## summary 骨架

`useSkeleton` 首屏骨架期间，`TableExt.Summary.Cell` 自动渲染骨架（与表格体一致）；照常用 `summary` 写 `<TableExt.Summary.Row><TableExt.Summary.Cell>` 即可，无需手动处理 fetching。

<code src="../../packages/antd-ext/examples/TableExt/summary.tsx"></code>

## API

除下列扩展属性外，其余属性与 antd `Table` 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| columns | 表格列配置 | [ColumnsTypeExt[]](#columntypeext) | - |
| useSkeleton | 首屏骨架屏，仅首次 `loading=true` 且无数据时展示骨架行 | boolean | false |
| emptyDesc | 空数据文案 | string | - |
| useEmpty | 无数据时展示独立空态样式（不含表头） | boolean | false |
| cellEllipsisRows | 单元格省略行数，超出省略并 tooltip 展示全部 | number | 1 |
| tdTooltip | 单元格省略时 tooltip 的配置 | TooltipProps | - |
| theme | 局部指定 antd-ext 主题，优先级高于外层 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |

### ColumnTypeExt

继承 antd `ColumnType`，新增以下属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| useDefaultRender | 是否使用 TableExt 处理过的默认 render（骨架屏 / 空值 / 省略 tooltip）；设 `false` 时该列直接用自己的 `render`，不包裹 | boolean | true |
