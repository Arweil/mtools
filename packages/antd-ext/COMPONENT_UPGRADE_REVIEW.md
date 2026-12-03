# antd-ext v2.0 组件升级审查台账

> 创建时间：2026-07-28
> 审查范围：`packages/antd-ext` 在 antd v5 升级 antd v6 后的组件实现、样式、示例、文档与测试
> 文档定位：独立审查跟踪文档。后续逐组件审查时在本文档补充证据、结论、问题单与关闭记录。

---

## 1. 审查目标

审查 antd-ext 在 antd v6 升级后的组件实现、样式、示例、文档与测试，重点确认：

- 封装设计是否合理，扩展 API 是否与 antd 原生语义一致。
- 代码是否可维护，主题、wrapper、semantic styles 边界是否清晰。
- hermes / zeus / 无主题场景及关键交互态是否符合预期。
- 文档是否面向开发者使用，示例是否清晰、可运行、不误导。
- 测试是否覆盖核心行为、扩展 props、v6 迁移风险和回归风险。

无法验证的内容必须标记为 `待确认` / `待复核`，不得写成 `通过`。

---

## 2. 审查标准

| 类别 | 标准 |
| --- | --- |
| antd v6 兼容 | 内部不继续消费 deprecated API；优先使用 `classNames` / `styles` semantic slot；静态 API 主题策略清晰 |
| 封装边界 | 只封装明确的业务默认行为、主题标准化和必要扩展；不重复实现 antd 已提供能力 |
| API 语义 | 不新增与 antd 原生语义冲突的 API；不主动剔除 antd 类型仍暴露的 deprecated props，但内部不再使用 |
| props 透传 | 扩展 props 不泄漏到 DOM；不要把未使用的原生 props 解构出来再原样塞回组件 |
| 样式边界 | antd 内层样式走 semantic slot；antd-ext 自有 wrapper / 布局 / 组合态走 `antd-style/createStyles` |
| 主题策略 | `themeExt` 是全局主题；组件 `theme` 只做局部覆盖；`无主题` 表示不传 `theme` / `undefined`，不是第三套主题 |
| 文档边界 | 组件页只写开发者使用该组件需要关心的内容；通用主题、迁移说明、内部实现细节不逐组件重复 |
| 示例规范 | 一个 demo 聚焦一个开发者任务；纯功能 demo 不加主题切换；主题切换只出现在样式相关 demo |
| 注意事项 | 只记录真实限制或冲突；没有组件特有 caveat 时不写“注意事项” |
| 测试策略 | 测行为和 API 合约；修复 API、warning、视觉问题时补回归测试或明确未补原因 |

---

## 3. 标准执行流程

每个组件按以下步骤执行，并把结果写入组件记录和问题池：

1. 读取公共导出、组件源码、样式、类型、示例、文档、测试。
2. 静态扫描 API 语义、props 透传、deprecated API、旧路径、旧组件名、wrapper 边界。
3. 审查文档和示例是否符合“开发者使用文档”定位。
4. 必须使用 **Playwright MCP** 开两个 tab：旧站 `https://arweil.github.io/mtools/antd-ext/{kebab-component}`，本地 `http://localhost:8000/mtools/antd-ext/{kebab-component}`；端口以当前环境为准。
5. 记录页面标题、article/demo 是否渲染、404/超时、console warning/错误。
6. 逐个点击 demo 的关键控件：输入类检查 focus、allowClear、disabled、prefix/suffix、Search、Password、TextArea；弹层类必须打开 popup/modal/drawer/dropdown 检查。
7. 运行本组件相关 `tsc` 和单测；公共工具、导出或文档路径变更时扩大到 build / docs build。
8. 更新组件矩阵、问题池、组件记录；未完成 Playwright MCP 交互或历史对比时保持 `待确认` / `待复核`。

运行态结论用文字记录即可，不要求保存截图文件。
in-app Browser 不能替代 Playwright MCP 作为本审查的运行态验证工具。

---

## 4. 问题等级

| 等级 | 含义 | 处理要求 |
| --- | --- | --- |
| P0 | 阻塞发布、运行时错误、类型不可用、核心样式严重回归 | 发布前必须修复并补测试 |
| P1 | 影响主要场景、文档误导、主题或交互有明显缺口 | 本轮审查闭环前修复或明确延期理由 |
| P2 | 局部维护性、边界用例、示例补齐、轻微样式差异 | 进入跟踪池，可批量处理 |
| P3 | 优化项或长期治理项 | 记录即可 |

---

## 5. 验证命令

| 命令 | 使用场景 |
| --- | --- |
| `npx.cmd tsc -p packages/antd-ext/tsconfig.json --noEmit` | 类型检查 |
| `npm.cmd --workspace @m-tools/antd-ext run test -- ComponentName` | 单组件测试 |
| `npm.cmd --workspace @m-tools/antd-ext run test` | 公共逻辑或跨组件改动 |
| `npm.cmd --workspace @m-tools/antd-ext run build` | 公共导出、构建产物或包级改动 |
| `npm.cmd run site:build` | 文档导航、`<code src>`、站点构建相关改动 |

---

## 6. 组件审查矩阵

| 组件/模块 | 设计 | 维护性 | v6 兼容 | 样式一致 | 文档 | 测试 | 工程化 | 状态 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ButtonExt | 通过 | 通过 | 待确认 | 待确认 | 通过 | 有问题 | 通过 | 有问题 | 异步 loading、防抖主路径通过；文档已规范化，测试与视觉基线仍需补齐 |
| CascaderExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 文档已补；基础示例保留默认选项和空态；本地运行态通过，旧站 404 导致历史视觉基线缺失 |
| ConfigProviderExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 文档去除旧 `config()`；示例去除 `native` 主题切换和 deprecated API；旧站 Playwright MCP 超时待复核 |
| DatePickerExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 文档与示例已规范化；统一 shell 支持 DatePicker / RangePicker / Picker 变体的主题与 outline；历史站 demo 为空，视觉基线待补 |
| DrawerExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 已统一关闭语义到 antd `onClose`；修正 `className/rootClassName` 语义；历史视觉基线待补 |
| InputExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 已补齐 Search/TextArea/Password 的 outline 扩展；文档示例拆分完成；历史视觉基线待补 |
| ModalExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 已删除无意义的静态方法包装；组件本体与 `useModal()` 已统一主题扩展结构；修复自定义 icon 被背景层盖住的问题；旧站对比待补 |
| notificationExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 已按 antd 官方推荐收敛主题入口到 `notificationExt.useNotification()`；直接静态主题包装已移除；最终点击态待复核 |
| NumericInput | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 自实现 useCursor/useUpdateLayoutEffect 替代 rc-component 内部路径；formatNumber 参数改名；文档示例规范化；历史视觉基线待补 |
| RadioGroupExt | 通过 | 通过 | 通过 | 通过 | 通过 | 通过 | 通过 | 待确认 | 恢复旧站 borderless 视觉（border:0、白色分隔线、min-width 80px）；修复无主题时不应附加主题样式类；示例改为主题切换器内嵌模式；旧站 button style 历史视觉基线缺失，本地运行通过 |
| RangeNumberExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 示例拆分为基础用法+线框模式；补 outline/label/isRequired/theme API；去除无用 blur 事件参数；类型定义改为代码块；旧站有效历史基线，本地运行通过 |
| SelectExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | 示例拆分为基础用法+线框模式+多选checkbox；删除废弃 `dataMap` prop 相关代码路径；移除旧 demo 中 `Input.Group` 和 `defaultValue` 受控字段 deprecated 用法；文档按开发者使用边界整理扩展 API；包 tsconfig 统一 strict，SelectExt + 共用 OutLineWrapper 已 strict-clean（TRK-044）；旧站视觉基线待补；本地运行通过 |
| TableExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | summary 恢复 antd 原生签名 + 新增 summaryWithLoading；移除冗余 `enums` 与 `hidden` 列封装（`hidden` 交 antd v6 原生，叶子+分组均支持）；`pagination.position`→`placement`（v6 废弃）；移除分页 onChange 300ms debounce；骨架屏改为 `idle`\|`loading`\|`done` 单状态机；useEmpty 文案抽取去重；示例重构为 5 个聚焦拓展的 demo（前端分页/骨架屏/单元格省略/空态/带 loading 的 summary），剔除 antd 原生展示（固定列/筛选/滚动/前后端分页）与前后端分页重复；文档对齐已审组件结构（intro + 拓展 demo + API 扩展属性表）；strict 错误已修；旧站视觉基线待补 |
| TreeExt | 通过 | 通过 | 通过 | 待确认 | 通过 | 通过 | 通过 | 待确认 | getNodeMore 重构（返回值收敛为 MenuProps['items']，改用 titleRender 不侵入 treeData，新增 nodeMoreIcon，去 Omit 冗余）；useStyles 删除对 nodeHoverBg/nodeSelectedBg/checkbox 的冗余 CSS 覆盖改走 Tree semantic token（theme.ts 补 nodeSelectedBg）；删除 not-showline/is-blockNode 幽灵类名；示例合并为单个节点更多操作 demo（含主题切换）；旧站视觉基线待补 |
| UploadExt | 通过 | 通过 | 通过 | 通过 | 通过 | 通过 | 通过 | 待确认 | 修复 useMapTheme 断引用；修复 4 个 strict 类型错误；重写 useStyles 适配 antd v6 新增 upload-list-item-container 层（全宽 64px 行布局，图标 32×32，specificity 0,5,0）；Playwright MCP 本地与旧站视觉基线对比一致 |
| LayoutExt | 未开始 | 未开始 | 未开始 | 未开始 | 未开始 | 未开始 | 未开始 | 延后审查 | 布局类改动放到组件审查最后处理 |
| 公共工具 | 未开始 | 未开始 | 未开始 | 不适用 | 未开始 | 未开始 | 未开始 | 待审查 | `useTokenExt`、`mergeSemanticStyles`、`renderWithTheme`、模板 |
| 导出与包配置 | 未开始 | 未开始 | 未开始 | 不适用 | 未开始 | 未开始 | 未开始 | 待审查 | `components/index.ts`、`package.json`、sideEffects、peerDeps |

---

## 7. 待跟踪问题池

> 问题池只保留需要跟踪的事实和下一步；详细证据写到对应组件短记录，不重复展开“影响/关闭条件”长表。

### 未关闭问题

| ID | 等级 | 范围 | 摘要 | 下一步 | 状态 |
| --- | --- | --- | --- | --- | --- |
| TRK-003 | P1 | ProSearchTable | 公共导出已无该组件，但文档仍存在 | 删除文档或明确废弃迁移路径，同步导航 | 待处理 |
| TRK-004 | P2 | 介绍页 | 仍描述 emotion/Mix 旧架构 | 改为 v6 CSS variables、semantic styles、antd-style 架构说明 | 待处理 |
| TRK-005 | P2 | 文档规范 | 未审组件文档普遍缺少准确扩展 API，通用主题/迁移规则缺统一入口 | 组件页只写使用边界；通用内容集中到总览/升级指南 | 待处理 |
| TRK-008 | P2 | 样式回归 | 核心组件还缺统一的升级前后运行态验收记录 | 通过 Playwright MCP 两 tab 逐组件记录文字化观察，不保存截图产物 | 待处理 |
| TRK-009 | P3 | 工程化 | 根 `engines.node >=14` 是否仍满足 v6 构建链路待确认 | 确认最低 Node 版本并同步包配置/文档 | 待确认 |
| TRK-010 | P1 | 旧示例目录 | `FormItemExt`、`LayoutV2`、`ProSearchTable` 示例目录仍存在 | 删除或迁移，确认文档导航不再引用 | 待处理 |
| TRK-011 | P2 | ButtonExt | 旧站页面 article 为空，无法作为视觉基线 | 查旧站加载失败原因或补旧版本本地构建 | 待处理 |
| TRK-013 | P2 | ButtonExt | 单测缺 theme 边界、className 合并、loading 优先级、`debounce=true`、`autoInsertSpace` | 补回归测试 | 待处理 |
| TRK-014 | P2 | ButtonExt | `autoInsertSpace` 按主题切换是否符合旧版待确认 | 对比旧源码/旧视觉基线后决定实现或文档说明 | 待确认 |
| TRK-020 | P2 | CascaderExt | 旧站页面 404，无法完成历史视觉对比 | 查旧版是否未发布；必要时补旧版本本地构建 | 待处理 |
| TRK-023 | P2 | ConfigProviderExt | 旧站 Playwright MCP 导航超时，历史证据缺失 | 网络稳定后重试或补旧版本本地构建 | 待确认 |
| TRK-030 | P2 | DatePickerExt | 旧站 article 为空，popup/outline/RangePicker 等历史视觉基线缺失 | 查旧站加载失败原因或补旧版本本地构建 | 待处理 |
| TRK-034 | P2 | DrawerExt | 未完成 header/footer/mask/button 新旧视觉逐项对比 | 补 Playwright MCP 交互观察或旧版本本地构建 | 待处理 |
| TRK-038 | P2 | InputExt | 旧站 article 为空，outline 与子组件历史视觉基线缺失 | 补旧版本本地构建或人工验收记录 | 待处理 |
| TRK-039 | P1 | InputExt | `outline + allowClear` 代码/单测已修复，但最新点击态文字化复核未完成 | 用 Playwright MCP 点击普通/allowClear/子组件输入框后更新结论 | 复核待补 |
| TRK-041 | P2 | ModalExt | 旧站 `modal-ext` 历史视觉/交互对比尚未闭环 | 用 Playwright MCP 重试旧站；失败时补旧版本本地构建或人工基线记录 | 待处理 |
| TRK-042 | P2 | notificationExt | 组件实现调整后的最终 Playwright MCP 点击态复核未完成 | 点击基础用法 demo 的主题切换、打开通知、带确认按钮，确认 notice 渲染、actions 关闭和 console | 复核待补 |
| TRK-044 | P1 | 工程化/全包 | 包 `tsconfig.json` 统一为 `strict` 后暴露的历史 strict 类型错误。已审所有非 Layout 组件已全部修复（SelectExt、InputExt、DatePickerExt、RangeNumberExt、OutLineWrapper、TableExt、TreeExt、UploadExt）。仅剩 LayoutExt 17 个未修。包级 `tsc --noEmit` 与 father 构建在 Layout 修完前为红 | Layout 阶段修 17 个；全部修完后恢复包级 tsc/构建绿色 | 待处理 |
| TRK-002 | P1 | LayoutExt | 文档仍引用 `examples/LayoutV2`、`LayoutV2.useLayout`、`BaseLayoutExt` | 布局类审查最后处理；届时统一为 `LayoutExt` 路径/API 并验证示例构建 | 延后处理 |
| TRK-006 | P2 | LayoutExt | 示例直接依赖 `@emotion/react` 做全局样式 | 布局类审查最后处理；届时判断是否保留示例依赖 | 延后处理 |

### 已关闭问题

| ID | 范围 | 关闭摘要 |
| --- | --- | --- |
| TRK-001 | ConfigProviderExt | 删除旧 `config()` 文档入口，保留当前 `themeExt/tokenExt` 使用说明 |
| TRK-012 | ButtonExt | 文档收敛为示例、扩展 API、`isAsyncClick` 与 `loading` 的特有说明 |
| TRK-015 | ButtonExt | 示例移除 `native/default` 主题概念 |
| TRK-016 | CascaderExt | 新增组件文档页 |
| TRK-017 | CascaderExt | 示例移除 `native` 切换项 |
| TRK-018 | CascaderExt | 补充 `styles.popup.root` 与默认 popup 样式合并测试 |
| TRK-019 | CascaderExt | 完成本地运行态复核记录 |
| TRK-021 | ConfigProviderExt | 示例移除 `native` 主题切换 |
| TRK-022 | ConfigProviderExt | 示例清理 `Space direction`、`Drawer width` 等 v6 deprecated 用法 |
| TRK-024 | 示例规范 | 已审组件示例按开发者任务拆分 |
| TRK-025 | CascaderExt | 通过 `styles.popup.listItem` 解除空态菜单项宽度限制并补测试 |
| TRK-026 | DatePickerExt | 文档改为基础用法、线框模式、Picker 类型、局部主题和 API 表 |
| TRK-027 | DatePickerExt | 示例拆分并移除 `Card`/`native` 主题展示 |
| TRK-028 | DatePickerExt | Picker 变体内部改用 `<DatePicker picker="..." />`，去除 legacy warning |
| TRK-029 | DatePickerExt | 补 Picker 变体 legacy warning 回归测试 |
| TRK-031 | DrawerExt | 关闭语义统一回 antd `onClose` |
| TRK-032 | DrawerExt | 修正 `className` 与 `rootClassName` 层级语义并补测试 |
| TRK-033 | DrawerExt | 文档重写为基础用法和扩展 API 表 |
| TRK-035 | InputExt | Search/Password/TextArea 统一支持 outline 扩展并剔除扩展 prop |
| TRK-036 | InputExt | 改为集中剔除扩展 prop，保留原生 props 透传 |
| TRK-037 | InputExt | 文档拆分基础用法和子组件示例 |
| TRK-040 | ModalExt | 按 antd 官方推荐收敛主题入口到 `ModalExt.useModal()`；删除 `ModalExt.confirm/info/success/warning/error` 静态包装与 `modal.tsx`，method 触发改为通过 `ModalExt.useModal()` 获取 modal api 后直接调用 `modal.confirm()` 等方法 |
| TRK-007 | 文档构建 | `npm.cmd run site:build` 已通过；旧 ProSearchTable 页面仍作为 TRK-003/TRK-010 单独跟踪 |
| TRK-043 | notificationExt | 按 antd 官方推荐收敛主题入口到 `notificationExt.useNotification()`；删除 `notificationExt.success/info/warning/error/open` 主题静态包装；业务函数触发时直接接收 hook api 后调用 `api.success()` 等方法 |

---

## 8. 逐组件短记录

后续每审查一个组件，只追加短记录；结论状态以“组件审查矩阵”为准，问题详情以“待跟踪问题池”为准。

模板：

```md
### ComponentName

- 时间：
- 文件：源码 / 样式 / 示例 / 文档 / 测试
- Playwright MCP：旧站状态；本地状态；console；关键交互结论
- 验证命令：实际执行命令和结果
- 结论摘要：设计/维护性/v6/样式/文档/测试的关键判断
- 关联问题：TRK-xxx
```

### ButtonExt

- 时间：2026-07-28
- 文件：`components/ButtonExt`、`examples/ButtonExt`、`docs/AntdExt/ButtonExt.md`
- Playwright MCP：本地页可打开且 demo 容器存在；旧站可打开但 article 为空，不能直接完成视觉对比。
- 验证命令：`build`、全量测试、`tsc --noEmit` 均通过。
- 结论摘要：设计、维护性、文档、工程化通过；v6 和样式一致性因 `autoInsertSpace` 与旧站基线缺失待确认；测试仍有补充项。
- 关联问题：TRK-011、TRK-013、TRK-014；已关闭 TRK-012、TRK-015。

### CascaderExt

- 时间：2026-07-28
- 文件：`components/CascaderExt`、`examples/CascaderExt/basic.tsx`、`docs/AntdExt/CascaderExt.md`
- Playwright MCP：旧站 404；本地页标题、demo、console 正常；基础示例不包含主题切换或 `native` 入口。
- 验证命令：`tsc --noEmit`、`test -- CascaderExt`、`site:build` 通过。
- 结论摘要：设计、维护性、v6、文档、测试、工程化通过；历史视觉基线缺失。
- 关联问题：TRK-020；已关闭 TRK-016、TRK-017、TRK-018、TRK-019、TRK-025。

### ConfigProviderExt

- 时间：2026-07-28
- 文件：`components/ConfigProviderExt`、`components/utils/theme.ts`、`components/utils/useTokenExt.tsx`、`examples/ConfigProviderExt`、`docs/AntdExt/ConfigProviderExt.md`
- Playwright MCP：本地页可打开；旧站导航超时待重试；本地曾发现的 v6 deprecated 示例用法已清理。
- 验证命令：`tsc --noEmit`、`test -- ConfigProviderExt` 通过。
- 结论摘要：设计、维护性、v6、文档、测试、工程化通过；旧站视觉对比待确认。
- 关联问题：TRK-023；已关闭 TRK-001、TRK-021、TRK-022、TRK-024。

### DatePickerExt

- 时间：2026-07-28
- 文件：`components/DatePickerExt`、`examples/DatePickerExt`、`docs/AntdExt/DatePickerExt.md`
- Playwright MCP：旧站 article 为空；本地页可打开；曾发现 Picker legacy warning，已改为 v6 `picker` API。
- 验证命令：`tsc --noEmit`、`test -- DatePickerExt`、`site:build` 通过。
- 结论摘要：设计、维护性、v6、文档、测试、工程化通过；popup、outline、RangePicker 历史视觉基线缺失。
- 关联问题：TRK-030；已关闭 TRK-026、TRK-027、TRK-028、TRK-029。

### DrawerExt

- 时间：2026-07-29
- 文件：`components/DrawerExt`、`examples/DrawerExt/basic.tsx`、`docs/AntdExt/DrawerExt.md`
- Playwright MCP：旧站标题可加载；本地打开与交互观察待补。
- 验证命令：`tsc`、`test -- DrawerExt`、`build` 通过。
- 结论摘要：设计、维护性、v6、文档、测试、工程化通过；样式一致性因视觉对比未闭环待确认。
- 关联问题：TRK-034；已关闭 TRK-031、TRK-032、TRK-033。

### InputExt

- 时间：2026-07-29
- 文件：`components/InputExt`、`examples/InputExt`、`docs/AntdExt/InputExt.md`、`tests/public-api-types.ts`
- Playwright MCP：旧站 article 为空；本地页可见基础用法、子组件、API；console 未见 antd deprecated warning；最新 `outline + allowClear` 点击态复核待补。
- 验证命令：`tsc --noEmit`、`test -- InputExt` 通过。
- 结论摘要：设计、维护性、v6、文档、测试、工程化通过；样式一致性仍需补 Playwright MCP 点击态和历史基线。
- 关联问题：TRK-038、TRK-039；已关闭 TRK-035、TRK-036、TRK-037。

### ModalExt

- 时间：2026-07-29
- 文件：`components/ModalExt`、`examples/ModalExt/theme.tsx`、`examples/ModalExt/static.tsx`、`docs/AntdExt/ModalExt.md`、`tests/public-api-types.ts`
- Playwright MCP：本地页标题为 `ModalExt`；主题风格 demo 覆盖无主题 / hermes / zeus；method 触发 demo 已恢复为 `ModalExt.useModal()` 获取 modal api 后直接调用 `modal.confirm()` 的示例；最新主题风格和 method demo 的 MCP 点击态仍需最终复核；旧站对比待补。
- 验证命令：`npx.cmd tsc -p packages/antd-ext/tsconfig.json --noEmit` 通过；`npm.cmd --workspace @m-tools/antd-ext run test -- ModalExt` 通过（1 file / 5 tests）；`npm.cmd run site:build` 通过。
- 结论摘要：组件本体与 `ModalExt.useModal()` 在 `themeExt` 下使用同一套扩展弹窗结构；文档只保留主题风格和静态方法触发主题弹窗示例，已删除无引用的 hook/custom 示例，并按 Modal 组件 / Modal method 分开扩展属性；`themeExt` 是启用 ModalExt 扩展弹窗结构的条件，`icon`、`backgroundImg`、默认业务图标和扩展壳层都依赖该结构；无意义静态包装已删除，消费者需要完全原生静态能力时使用从包中 re-export 的 antd 原生 `Modal`。
- 关联问题：TRK-041；已关闭 TRK-040。

### notificationExt

- 时间：2026-07-30
- 文件：`components/Notification`、`examples/NotificationExt/hooks.tsx`、`docs/AntdExt/NotificationExt.md`、`tests/public-api-types.ts`、`UPGRADE_PLAN.md`
- Playwright MCP：旧站标题为 `NotificationExt`，但 article 为空，不能完成历史视觉对比；本地页在实现调整前可打开，标题、article、两个 demo 和 console 基础状态正常；实现调整后的最终点击态复核未完成，不能写成通过。
- 验证命令：`npx.cmd tsc -p packages/antd-ext/tsconfig.json --noEmit` 通过；`npm.cmd --workspace @m-tools/antd-ext run test -- Notification` 通过（1 file / 7 tests）；`npm.cmd --workspace @m-tools/antd-ext run build` 通过；`npm.cmd run site:build` 通过。
- 结论摘要：按 antd 官方推荐收敛主题入口到 `notificationExt.useNotification()`；`contextHolder` 渲染在 `ConfigProviderExt themeExt` 作用域内时返回的 api 会启用 antd-ext 通知外壳；`notificationExt.success/info/warning/error/open` 主题静态包装已删除，业务函数触发时直接接收 hook api 后调用 `api.success()` 等方法；`actions` 使用 antd v6 原生字段，`needBtn` 只补默认确认按钮且不覆盖业务 `actions`；文档收敛为单个基础用法示例，示例内直接展示主题切换和 `api.success()` 调用。
- 关联问题：TRK-042、TRK-008；已关闭 TRK-043。

### NumericInput

- 时间：2026-07-30
- 文件：`components/NumericInput`、`examples/NumericInput/basic.tsx`、`examples/NumericInput/outline.tsx`、`docs/AntdExt/NumericInput.md`
- Playwright MCP：未执行，历史视觉基线待补。
- 验证命令：`npx.cmd tsc -p packages/antd-ext/tsconfig.json --noEmit` 通过；`npm.cmd --workspace @m-tools/antd-ext run test -- NumericInput` 通过（2 files / 22 tests）；`npm.cmd --workspace @m-tools/antd-ext run build` 通过。
- 结论摘要：自实现 `useCursor`（1:1 移植 rc-input-number，纯浏览器 Selection API）和 `useUpdateLayoutEffect`，替代 `@rc-component/input-number/es/hooks/useCursor` 和 `rc-util/es/hooks/useLayoutEffect` 内部路径导入，消除 v6 兼容风险；`formatNumber` 参数 `fixedNumber`/`devision` 改名为 `precision`/`division`；`stripThousandths` 正则简化为 `replace(/,/g, '')`；文档对齐 InputExt 规范（基础用法 + 线框模式 + API + 注意事项）并补 OutlineProps API；示例从单个混合 demo 拆为基础用法和线框模式两个 demo，去除 `alert` 和主题切换；render 测试从 5 条增至 9 条，补充 precision 截断、负数输入、outline 渲染、theme 主题切换。
- 关联问题：TRK-008；rc-component 内部路径导入风险已消除，无需单独跟踪。

### RadioGroupExt

- 时间：2026-07-31
- 文件：`components/RadioGroupExt/index.tsx`、`components/RadioGroupExt/useStyles.ts`、`examples/RadioGroupExt/basic.tsx`、`docs/AntdExt/RadioGroupExt.md`
- Playwright MCP：旧站有效历史基线（hermes/zeus native radio 可见）；本地页主题切换器（none/hermes/zeus）正常工作；无主题时 button group 无 `acss-` 类（antd 默认边框样式）；hermes/zeus 时 button group 挂载 `acss-` 类（borderless 主题样式）；主题切换全程无 console 错误/警告。
- 验证命令：`npx.cmd tsc -p packages/antd-ext/tsconfig.json --noEmit` 通过；`npm.cmd --workspace @m-tools/antd-ext run test -- RadioGroupExt` 通过（1 file / 6 tests）。
- 结论摘要：对照旧 `ThemeHermes.tsx` 修正 `useStyles`：`border: 0`、`min-width: 80px`、`text-align: center`、悬停用 `colorPrimaryL2`、禁用文字用 `colorWhite`；antd v6 已移除 `::before` 分隔线（`content: none`），改用 `margin-right: 2px` + `:last-child { margin-right: 0 }` 还原旧站 2px 间距视觉；移除失效的 `::before` 样式规则；修复 `index.tsx` 使 `styles.button` 仅在 `isButtonGroup && resolvedTheme` 同时为真时附加，避免无主题时覆盖 antd 默认边框；示例改为主题切换器内嵌（对齐 InputExt/DatePickerExt 规范）；补扩展 API 表；测试覆盖新的"无主题 + button 无 acss-"断言。
- 关联问题：无新增跟踪问题。

### RangeNumberExt

- 时间：2026-07-31
- 文件：`components/RangeNumberExt/index.tsx`、`components/RangeNumberExt/useStyles.ts`、`components/RangeNumberExt/style/index.ts`、`components/OutLineWrapper/index.tsx`、`components/InputExt/index.tsx`、`components/DatePickerExt/shared.tsx`、`components/SelectExt/index.tsx`、`examples/RangeNumberExt/basic.tsx`、`examples/RangeNumberExt/outline.tsx`、`docs/AntdExt/RangeNumberExt.md`
- Playwright MCP：旧站标题 `RangeNumberExt`、article 渲染正常，三个 Card 可见，旧 API 表含已废弃 `bordered` 行；本地页标题、"基础用法"、"线框模式"两个 demo、API 表均渲染正常；主题切换（none/hermes/zeus）和 focus/blur 交互无 console warning/error；outline hermes 模式 label 颜色与旧站一致（`rgb(143,149,158)`）。
- 验证命令：`tsc --noEmit` 通过；`test -- RangeNumberExt` 通过（1 file / 8 tests）；`test -- InputExt` 通过（1 file / 7 tests）；`test -- DatePickerExt` 通过（1 file / 9 tests）；`test -- SelectExt` 通过（1 file / 7 tests）；`site:build` 通过。
- 结论摘要：组件逻辑无问题——`val` 是格式化显示层缓冲，`isControlled` 判断受控/非受控，blur 后排序；`handleBeforeInputNumberBlur/AfterInputNumberBlur` 去除无用 `e` 参数；示例从单一大 demo 拆为基础用法+线框模式，移除 `Card/Form/Col/Row/alert` 过重依赖；文档补全 `outline/label/isRequired/theme` API，`RangeNumberVal` 类型改为代码块，删去旧 `bordered` 行。修复 outline 模式 label 颜色回退为黑色的问题（根因：`renderWithTheme` 包裹的 ConfigProvider 对同层 `OutLineWrapper` 不可见，`useTokenExt()` context 读不到主题）；重构 `OutLineWrapper`：合并 `OutLineWrapperBase` 和 `OutLineWrapper` 为单一组件，移除内部 `useTokenExt()` context 依赖，改为显式接收 `theme/tokenExt` prop，所有调用方（InputExt、DatePickerExt、SelectExt、RangeNumberExt）同步补传。
- 关联问题：无新增跟踪问题。

### SelectExt

- 时间：2026-08-03
- 文件：`components/SelectExt/index.tsx`、`components/SelectExt/useStyles.ts`、`components/OutLineWrapper/index.tsx`、`packages/antd-ext/tsconfig.json`、`examples/SelectExt/basic.tsx`、`examples/SelectExt/outline.tsx`、`examples/SelectExt/multipleCheckbox.tsx`、`docs/AntdExt/SelectExt.md`
- Playwright MCP：旧站视觉基线待补（未完成 Playwright MCP 双 tab 对比）；本地页标题 `SelectExt`、三个 demo（基础用法、线框模式、多选 Checkbox 样式）和 API 表均渲染正常；0 console error、0 warning；hermes label 颜色 `rgb(143,149,158)`，zeus label 颜色 `rgb(140,140,140)`，均与主题 `colorBlackL3` 一致；outline popup 宽与 OutLineWrapper 宽同步（480px）；multipleCheckbox 模式选中项 checkbox 背景为 `colorPrimary`，禁用项为 `colorBgContainerDisabled`。
- 验证命令：`tsc -p packages/antd-ext/tsconfig.json --noEmit`（已统一为 strict）SelectExt 与 OutLineWrapper 无 strict 错误；`test -- SelectExt` 通过（1 file / 7 tests）；`test -- SelectExt InputExt DatePickerExt RangeNumberExt` 通过（4 files / 31 tests，验证 OutLineWrapper ref 改动无回归）。
- 结论摘要：`SelectExt` 改为非泛型（移除 `<ValueType, OptionType>`，内部 `<Select>` 不写显式泛型、交推断），消除 `showSearch` 因 `FilterFunc` 逆变与硬编码 `DefaultOptionExtType` 冲突的 strict 类型错误；`useOptionCheckbox` 用 `!!` 规整为 `boolean`，修复 `multiple` 空值传必填位的 strict 错误。共用 `OutLineWrapper` forwardRef 修正：移除 `OutLineWrapperProps` 里误设的 `ref` 字段（与 forwardRef `RefAttributes` 冲突，致 T 被推断为 `unknown`、props 降级为 `RefAttributes<unknown>`），改用显式 `React.forwardRef<HTMLDivElement, OutLineWrapperProps>`，并给 `tokenExt` 补 `?? {}` 兜底。包 `tsconfig.json` 统一加 `strict: true`，与 root/编辑器一致，消除审查 tsc（非 strict）与编辑器（strict）strictness 不一致导致的漏检。其余：`REL_LABEL_KEY` 隐藏字段保存原始 label，解决 tooltip 包裹后 `filterOption` 搜索失效；`mergedClassNames` 兼容 function 和 object 两种 `classNames` 形式；`onOpenChange` 测量 `OutLineWrapper` 宽度后同步给 `popupMatchSelectWidth`；`outlineInjectStyle` 仅消费 `prefixCls`，`_mtPrefixCls`/`_token` 参数位为对齐 `OutLineWrapper.injectStyle` 签名而保留（P3，不影响行为）；`useStyles` 不接收 `theme/tokenExt`，popup checkbox 样式完全使用标准 antd token，随 `ConfigProvider` theme 自动跟随主题，无需主题分支。旧示例 demo 依赖 deprecated `Input.Group` 和 `Form.Item defaultValue` 受控用法已随示例重写消除；文档移除 `dataMap` breaking change 注记（不符合组件文档边界原则）。
- 关联问题：TRK-044（包统一 strict 后其余组件历史 strict 错误）；P3 静态扫描发现项记录在摘要中，不单独跟踪。

### TableExt

- 时间：2026-08-03
- 文件：`components/TableExt/index.tsx`、`components/TableExt/TypographyRowOne.tsx`、`components/TableExt/useStyles.ts`、`examples/TableExt/*`、`docs/AntdExt/TableExt.md`
- Playwright MCP：未执行，旧站视觉基线待补。
- 验证命令：`tsc -p packages/antd-ext/tsconfig.json --noEmit`（strict）TableExt 源码与示例无错；`test -- TableExt` 通过（1 file / 10 tests）；`site:build` 通过。
- 结论摘要：功能点对照 antd v6 后剥离冗余封装——`hidden` 列属性 antd v6 原生支持（5.13.0，`ColumnGroupType extends ColumnType` 故叶子+分组均生效），移除 `ColumnTypeExt.hidden` 重复声明与 `forEachTree` 的 hidden 过滤，交 antd 原生（`hidden` 测试仍通过）；`enums` 列 prop 无消费无文档，移除（dead code）。v6 兼容：`pagination.position`（v6 废弃）改 `placement`；tooltip 走 `mergeSemanticStyles` 合并 v6 `styles.root/container`；`Empty.PRESENTED_IMAGE_SIMPLE` v6 仍有效；`summary` 恢复 antd 原生签名，带 loading 的 summary 用新增 `summaryWithLoading`。可维护性：移除分页 `onChange` 300ms debounce（分页变更不应被防抖延迟/丢失，由消费侧按需处理）；骨架屏由 `fetching`(useState)+`isFirstTimeRendered`(useRef)+useEffect 重构为 `skeletonPhase: 'idle'\|'loading'\|'done'` 单状态机（行为等价，`fetching = enableSkeleton && phase==='loading'`，`'done'` 终态保证仅首屏骨架）；`useEmpty` 抽取 `emptyDescription` 去除与 `locale.emptyText` 的文案重复。保留的真实扩展：`useDefaultRender`（骨架屏/空值/省略默认 render）、`cellEllipsisRows` 多行省略（antd v6 仅单行）、`tdTooltip` 主题 tooltip、`useSkeleton` 首屏骨架行、`useEmpty` 无表结构空态、分页自动显隐与文案、hermes/zeus 主题样式。文档移除 antd 原生 `hidden` 行。strict 错误已修（`forEachTree` cols 类型/守卫、`tdTooltip ?? {}`、`cols.push(c)` 守卫、`TypographyRowOne useRef(null)`）。示例与文档重构：旧示例混入大量 antd 原生展示（固定列/筛选/滚动/前后端分页 Radio）且前后端分页在 base 与单独 demo 重复，全部删除；重写为 5 个聚焦拓展属性的 demo（基础用法、骨架屏 useSkeleton、单元格省略 cellEllipsisRows/tdTooltip、空态 useEmpty/emptyDesc、带 loading 的 summary summaryWithLoading），每个只演示 TableExt 拓展、不复述 antd 原生能力；文档对齐已审组件结构（intro 一句话 + 拓展 demo + `## API` 扩展属性表含列扩展 useDefaultRender），删除原"逻辑拓展/交互说明"分段；`forEachTree` 分组列递归与 `hidden` 改由 2 条单测覆盖。
- 关联问题：TRK-044（TableExt strict 已修）；TRK-008（旧站视觉基线）。

### TreeExt

- 时间：2026-08-04
- 文件：`components/TreeExt/index.tsx`、`components/TreeExt/useStyles.ts`、`components/utils/theme.ts`、`examples/TreeExt/basic.tsx`、`examples/TreeExt/getNodeMore.tsx`、`docs/AntdExt/TreeExt.md`、`components/TreeExt/__tests__/TreeExt.test.tsx`
- Playwright MCP：未执行（环境无 Playwright MCP），旧站与本地运行态视觉对比待补。
- 验证命令：`tsc -p packages/antd-ext/tsconfig.json --noEmit`（strict）TreeExt 源码与示例零错；`test -- TreeExt` 通过（1 file / 9 tests）；`site:build` 通过（tree-ext-demo-basic、tree-ext-demo-getnodemore）。
- 结论摘要：组件核心扩展是 `getNodeMore`（节点更多操作菜单），其余为 `blockNode/showIcon` 默认 `true`、主题标准化、TreeNode/DirectoryTree 静态属性透传。源码修复与重构：① `useStyles` 用 CSS 选择器硬覆盖 antd v6 Tree 的 `nodeHoverBg`/`nodeSelectedBg`/checkbox，与 `theme.ts` 已设的 `Tree.nodeHoverBg` token 冗余双重覆盖，且无主题时 `#EFF4FF` 兜底覆盖 antd 默认 hover（违反 UPGRADE_PLAN 3.5）；删除该 CSS 覆盖，hover 走已存在的 `Tree.nodeHoverBg` token，selected 在 `theme.ts` 补 `nodeSelectedBg: colorWeakPrimary`，checkbox 走 `colorPrimary` token，保留 switcher color（无对应 token）与 more 按钮（扩展外壳）。② 删除 `not-showline`/`is-blockNode` 幽灵类名（全包零样式定义，旧 emotion 遗留）。③ **`getNodeMore` API 重构**：返回值由 `DropDownProps` 收敛为 `MenuProps['items'] | undefined`（消费者直接给菜单项，不再写 `{ menu: { items } }` 外壳）；实现由 `mapTreeData` 克隆替换 title 改为 antd v6 `titleRender` 渲染，不再侵入/污染 treeData（原实现使 `onSelect` 里 `node.title` 变成 JSX）；新增 `nodeMoreIcon` 解开 more 按钮图标写死；`getNodeMore` 与 `titleRender` 互斥（同时传时 getNodeMore 优先）；删除 `Omit<TreeProps,'treeData'>` + 重新声明的冗余（`treeData` 已是 `TreeDataType[] | undefined`）。示例合并为单个节点更多操作 demo（含主题切换 + `nodeMoreIcon`）；文档去掉 antd 原生 `treeData` 行（非扩展），新增 `nodeMoreIcon` 行。P3 记录：`useStyles` 不接收 theme（无结构分支，可接受）。
- 关联问题：TRK-044（TreeExt strict 已修，包级 tsc 维持 18 = Layout 17 + UploadExt 1）；TRK-008（旧站视觉基线）。

### UploadExt

- 时间：2026-08-05
- 文件：`components/UploadExt/index.tsx`、`components/UploadExt/useStyles.ts`、`examples/UploadExt/basic.tsx`、`docs/AntdExt/UploadExt.md`、`components/UploadExt/__tests__/UploadExt.test.tsx`
- Playwright MCP：旧站有效历史基线（文件列表行高 64px、容器 206px 全宽、图标 32×32）；本地三种主题（none/hermes/zeus）布局与旧站一致，0 console error/warning；主题切换正常，文件类型图标（image/word/pdf/other/error）渲染正确。
- 验证命令：`tsc -p packages/antd-ext/tsconfig.json --noEmit`（strict）UploadExt 零错；`test -- UploadExt` 通过（1 file / 10 tests）；`site:build` 通过（upload-ext/index.html、upload-ext-demo-basic）。
- 结论摘要：组件核心扩展是 `listType` 不传时的自定义 picture-card 行列表模式（文件类型图标 + 文件名 + 删除按钮）与主题标准化。修复：① `useMapTheme` 改为 `useTokenExt` + `renderWithTheme`；② 4 处 strict 类型错误（`mapping` 索引、`fileList.length` 空值、`listType` 进 `includes`、`getFileIcon` 守卫）；③ `isCustomPictureCard` → `isPictureCard`（逻辑不变，命名更清晰）；④ `useStyles` 完全重写：旧版 72×72 container 覆盖与行布局 itemRender 冲突（antd v6 新增 `upload-list-item-container` 层，v5 没有），图标因无 CSS 尺寸约束撑爆到 1004×992px；新版改为全宽 64px 行布局，图标约束 32×32，选择器使用 `&.ant-upload-wrapper.ant-upload-picture-card-wrapper` 双 class 提升 specificity 到 `0,5,0` 稳赢 antd `:where()` 规则；无主题时走 antd token 兜底色；示例修复 `Space direction`→`orientation`（antd v6 废弃）。
- 关联问题：TRK-044（UploadExt strict 已修，包级 tsc 仅剩 Layout 17 个）；TRK-008（旧站视觉基线已通过 Playwright MCP 对比完成）。

---

## 9. 本轮待办

| 优先级 | 内容 | 关联问题 |
| --- | --- | --- |
| P1 | 清理已无公共导出的 ProSearchTable 文档/示例入口 | TRK-003、TRK-010 |
| P1 | 按 strict 修复其余组件历史类型错误，恢复包级 `tsc --noEmit` 绿色（仅剩 LayoutExt 17 个）| TRK-044 |
| P1 | 补 InputExt 最新点击态 Playwright MCP 复核，不得仅以单测替代 | TRK-039 |
| P1 | 补 notificationExt 实现调整后的 Playwright MCP 点击态复核 | TRK-042 |
| P2 | 建立旧站失效时的历史视觉基线替代方案 | TRK-008、TRK-011、TRK-020、TRK-030、TRK-034、TRK-038、TRK-042 |
| P3 | 确认 Node engines 与当前 v6 工具链要求 | TRK-009 |
| 延后 | 最后审查 LayoutExt 及 LayoutV2 旧路径、布局示例依赖 | TRK-002、TRK-006、TRK-010 |
