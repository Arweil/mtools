---
title: TreeExt
toc: menu
---

# TreeExt

`TreeExt` 基于 antd `Tree` 封装，扩展了节点更多操作菜单（`getNodeMore`）、主题支持，并将 `blockNode` / `showIcon` 默认值调整为 `true`。

## 节点更多操作

通过 `getNodeMore` 返回菜单项为节点渲染右侧更多操作按钮，点击展开下拉菜单；支持主题切换与 `nodeMoreIcon` 自定义图标。

<code src="../../packages/antd-ext/examples/TreeExt/getNodeMore.tsx"></code>

## API

在 antd `Tree` 的基础上新增以下属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 局部指定 antd-ext 主题；不传时继承 `ConfigProviderExt themeExt` | `'hermes' \| 'zeus'` | - |
| getNodeMore | 基于节点数据返回更多操作菜单项；返回 `undefined` 或空数组则该节点不渲染更多按钮。仅 `treeData` 模式生效，与 `titleRender` 互斥（同时传时 `getNodeMore` 优先） | `(tdn: TreeDataNodeExt) => MenuProps['items'] \| undefined` | - |
| nodeMoreIcon | 更多操作按钮图标 | `ReactNode` | `<EllipsisOutlined />` |

> `TreeExt.DirectoryTree` 与 `TreeExt.TreeNode` 透传自 antd `Tree`，可直接使用。
