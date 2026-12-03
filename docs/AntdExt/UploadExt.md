---
title: UploadExt
toc: menu
---

# UploadExt

基于 antd `Upload`，扩展了默认文件列表展示和主题标准化。

## 基础用法

`listType` 不传时启用自定义 picture-card 模式：按文件类型（图片、Word、PDF、其它）显示对应图标，上传中展示进度条，完成/错误态展示文件名和删除按钮。

<code src="../../packages/antd-ext/examples/UploadExt/basic.tsx"></code>

## API

继承 antd [Upload](https://ant.design/components/upload-cn) 全部属性，以下为扩展属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 主题风格 | `'hermes' \| 'zeus'` | - |
