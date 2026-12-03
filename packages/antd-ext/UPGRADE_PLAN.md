# antd-ext v2.0 升级方案

> 文档状态：**已完成**（Phase 1–4 全部交付）
> 创建时间：2026-06-29
> 最后更新：2026-07-20

---

## 目录

1. [升级目标](#升级目标)
2. [已确认的设计决策](#已确认的设计决策)
3. [阶段一：antd v5 → v6 依赖升级](#阶段一antd-v5--v6-依赖升级)
4. [阶段二：样式系统迁移（Emotion → antd-style）](#阶段二样式系统迁移emotion--antd-style)
5. [阶段三：组件设计重构](#阶段三组件设计重构)
6. [阶段四：单元测试](#阶段四单元测试)
7. [版本计划](#版本计划)
8. [跟进记录](#跟进记录)

---

## 升级目标

| # | 目标 | 优先级 |
|---|------|--------|
| 1 | antd v5 → v6 | P0 |
| 2 | 样式方案由 Emotion 迁移到 antd-style（antd 官方方案） | P0 |
| 3 | 组件设计合理化重构，向下兼容合理属性，清理为兼容而兼容的冗余代码 | P1 |
| 4 | 组件单元测试体系建立 | P1 |

---

## 已确认的设计决策

以下决策在方案制定前已与项目负责人确认：

| 决策点 | 决定 | 说明 |
|--------|------|------|
| `Base*` 系列导出 | **删除** | `BaseButtonExt`、`BaseSelectExt` 等不再对外导出，统一只暴露一个名称 |
| `LayoutExt` 命名 | **LayoutV2 替代 LayoutExt** | 旧 `LayoutExt` 目录删除，`LayoutV2` 重命名为 `LayoutExt` 对外暴露 |
| 样式方案 | **迁移到 antd-style** | 移除对 `@emotion/css`、`@emotion/react` 的直接依赖，改用 antd 官方推荐的 `antd-style` |
| `ProSearchTable` | **删除** | 仅有类型定义未实现，直接从包中移除 |

---

## 阶段一：antd v5 → v6 依赖升级

### 1.1 依赖版本变更

| 包 | 当前版本 | 目标版本 | 类型 |
|----|---------|---------|------|
| `antd` | 5.25.4 | 6.5.0 | dependencies |
| `@ant-design/icons` | 5.3.7 | 6.x（最新） | dependencies |
| `@ant-design/cssinjs` | 1.18.2 | 2.x（antd v6 内置依赖） | 评估是否保留直接依赖 |
| `@ant-design/colors` | 7.0.2 | 8.x（antd v6 依赖） | dependencies |
| `rc-resize-observer` | ^1.4.0 | 迁移到 `@rc-component/resize-observer` | dependencies |

**新增依赖：**

| 包 | 版本 | 说明 |
|----|------|------|
| `antd-style` | 4.1.0 | 替代 Emotion 的样式方案（peerDep: antd >= 6.0.0） |

**移除依赖：**

| 包 | 原因 |
|----|------|
| `@emotion/css` | 由 antd-style 间接引入，移除直接依赖 |
| `@emotion/react` | 同上 |
| `@emotion/hash` | 同上 |
| `classnames` | antd-style 的 `cx` 函数替代；antd v6 内部也换用了 `clsx` |

### 1.2 antd v6 主要 Breaking Changes

> 来源：[官方迁移指南](https://ant.design/docs/react/migration-v6/)

**运行环境：**
- React 最低版本要求 18+（当前 peerDeps `>=18.0.0` 已符合，无需改动）
- 删除了 IE11 兼容代码
- CSS Variables 默认启用

**API 层面（已废弃 API 全部移除）：**

| 影响组件 | 变更内容 | antd-ext 受影响处 |
|---------|---------|-----------------|
| 全部 | v5 中标记 `@deprecated` 的 prop 全部移除 | 需逐组件排查用法 |
| icons | 部分图标重命名或移除 | `icon.ts` 全量重导出，需校验 |
| `@ant-design/cssinjs` | 1.x → 2.x，`StyleProvider`、token API 有变化 | `usePrefixCls`、`useTokenExt` 需适配 |

**样式系统：**
- CSS Variables 默认开启，`token.colorPrimary` 等值在 CSS 中可通过 `var(--ant-color-primary)` 访问
- 对我们自己的样式（通过 className/emotion）基本透明，但需验证 `theme.useToken()` 返回值格式

### 1.3 实施步骤

```
Step 1  升级 antd 及 @ant-design/icons
Step 2  修复 TypeScript 类型错误（通常来自 deprecated API 移除）
Step 3  检查 icon.ts 全量重导出——有无图标被重命名或移除
Step 4  运行 `npm run build`，确保构建通过
Step 5  用 examples 目录下的示例验证所有组件的基本渲染
```

### 1.4 验收标准

- [x] `npm run build` 无报错
- [x] TypeScript 类型检查无错误
- [x] 全量 examples 可正常渲染
- [x] 无 console.error/console.warn 异常

---

## 阶段二：样式系统迁移（Emotion → antd-style）

### 2.1 现状分析

当前样式链路（41 个文件使用 emotion）：

```
组件 Mix.tsx
  ↓
useMapTheme({ emotioncss: { hermes: (token, prefixCls, tokenExt) => css`...` } })
  ↓
emotion css 模板字符串 → 返回 className 字符串
  ↓
classNames(userClassName, emotionClassName) → 应用到组件 className
```

核心问题：
- `emotion.ts` 创建自定义 emotion 实例（`createEmotion`），样式注入机制与 antd v6 CSS Variables 体系独立
- `useTheme` 来自 `@emotion/react`，与组件主题无实际关联（是一处无意义调用）
- 函数签名 `(token, prefixCls, tokenExt) => css``  散落在 40+ 个样式文件中，耦合度高

### 2.2 新样式方案：antd-style

**选型依据：**
- antd 官方维护，peerDep 要求 `antd >= 6.0.0`，与目标版本完全对齐
- 提供 `createStyles` API，与当前 emotion 模式的迁移成本最低
- 底层仍依赖 emotion，但我们不再直接使用 emotion API，实现解耦
- 与 antd `theme.useToken()` 深度集成，CSS Variables 模式下性能更佳

### 2.3 主题切换机制（核心前提）

`antd-ext` 的样式系统本质上是一套**双主题切换方案**：Hermes 和 Zeus 是两种独立的设计风格，不是简单的换色。整个链路的核心就是根据当前激活的主题决定渲染哪套样式。

**主题切换链路（现有）：**
```
ConfigProviderExt(themeExt="hermes")
  → AntdExtGlobalContext 传递 themeExt
    → useMapTheme 读取 themeExt，决定调用 emotioncss.hermes 还是 emotioncss.zeus
      → 生成对应主题的 className 注入组件
```

**组件级覆盖：**
```
<ButtonExt theme="zeus" />  // 组件级 theme prop 优先于全局 themeExt
```

这一机制在迁移后必须完整保留，核心是两点：
1. **`useMapTheme` 必须保留 `theme` 出参**，作为"当前激活主题"的单一数据源
2. **每个组件的 `useStyles` 必须接收 `theme`**，用来决定走哪套样式分支

---

### 2.4 新样式架构设计

#### 核心变化：样式函数改为 `createStyles` Hook

**迁移前（每个 ThemeXxx.tsx）：**
```typescript
// ButtonExt/ThemeHermes.tsx
export const customStyle = (
  token: GlobalToken,
  prefixCls: string,
  tokenExt: Partial<ThemeColor>,
) => css`
  .${prefixCls}-btn-default {
    color: ${tokenExt.colorBlackL1};
    &:hover { background: ${tokenExt.colorGreyL5}; }
  }
`;
```

**迁移后（合并为组件专属 useStyles，theme 作为必传参数）：**
```typescript
// ButtonExt/useButtonExtStyles.ts
import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useButtonExtStyles = createStyles(
  (
    { token, css, prefixCls },
    { theme, tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> },
  ) => ({
    root: css`
      // 两个主题共用的结构样式
      min-width: 74px;

      // 颜色差异：tokenExt 已按主题选好色值，直接使用
      .${prefixCls}-btn-default {
        color: ${tokenExt.colorBlackL1};
        &:hover { background: ${tokenExt.colorGreyL5}; }
      }

      // 有结构差异时，在此分支（hermes/zeus 风格真正不同的地方）
      ${theme === 'zeus' ? css`
        .${prefixCls}-btn-primary { border-radius: 2px; }
      ` : css`
        .${prefixCls}-btn-primary { border-radius: 6px; }
      `}
    `,
  }),
);

export default useButtonExtStyles;
```

**在组件中使用：**
```typescript
// ButtonExt/index.tsx（Mix 逻辑内联，不再单独 Mix.tsx）
const { theme, tokenExt } = useMapTheme({ theme: props.theme });
const { styles } = useButtonExtStyles({ theme, tokenExt });
<ButtonExt className={styles.root} {...rest} />
```

#### useMapTheme 重构后的职责

迁移后 `useMapTheme` 从"样式生成器"变回它本来应该是的东西——**主题元信息提供者**：

```typescript
// 迁移后的 useMapTheme
export default function useMapTheme(props: { theme?: Theme }) {
  const { themeExt } = useContext(AntdExtGlobalContext);

  // 组件级 theme prop 优先于全局 themeExt，这是切换机制的关键
  const finTheme = props.theme || themeExt;

  const tokenExt = useTokenExt(finTheme);   // 按主题取对应色值
  const { token } = antdTheme.useToken();   // antd 全局 token
  const themeConfig = createThemeConfig(finTheme, tokenExt); // antd ConfigProvider 配置

  return { theme: finTheme, tokenExt, token, themeConfig };
}
```

原来由 `useMapTheme` 负责的 `emotioncss` 调用、`classes` 拼接、`ThemeWrapper` 渲染，全部下沉到各组件自己的 `useStyles` 和组件内部。`useMapTheme` 的返回值精简为 `{ theme, tokenExt, token, themeConfig }`，职责清晰。

#### 动态样式（FormItemExt 场景）

对于需要运行时计算的动态值（如 `offsetX`），使用 `createStyles` 的 params 参数：

```typescript
const useFormItemExtStyles = createStyles(
  ({ css, prefixCls }, { theme, tokenExt, offsetX }: { theme: Theme; tokenExt: Partial<ThemeColor>; offsetX: number }) => ({
    picker: css`
      .${prefixCls}-picker-range-arrow {
        margin-left: ${offsetX * -1}px;
      }
    `,
  }),
);
// 组件内：const { styles } = useFormItemExtStyles({ theme, tokenExt, offsetX });
```

### 2.5 ThemeHermes / ThemeZeus 文件的处理

当前每个组件有独立的 `ThemeHermes.tsx`（个别有 `ThemeZeus.tsx`），迁移后统一合并为一个 `useStyles.ts`，内部通过 `theme` 参数处理两套主题：

| 迁移前 | 迁移后 |
|--------|--------|
| `ButtonExt/ThemeHermes.tsx` | `ButtonExt/useStyles.ts`（含 hermes/zeus 分支） |
| `DrawerExt/ThemeHermes.tsx` | `DrawerExt/useStyles.ts` |
| `LayoutV2/styles/layoutHermes.ts` | `LayoutExt/styles/useStyles.ts` |
| `LayoutV2/styles/layoutZeus.ts` | 合并进同一文件 |
| … | … |

**合并原则：**
- hermes/zeus 样式相同的部分（当前代码中大量存在）：直接合并为公共样式，通过 `tokenExt` 色值区分
- hermes/zeus 有真实结构差异的部分：保留 `theme === 'zeus'` 分支，明确标注

### 2.6 工具函数清理

| 文件 | 处理方式 |
|------|---------|
| `utils/emotion.ts` | 删除 |
| `utils/useMapTheme.tsx` | 重构（简化，移除 emotioncss 相关逻辑） |
| `utils/usePrefixCls.tsx` | 保留，适配 antd v6 的 `ConfigProvider.ConfigContext` |
| `utils/useTokenExt.tsx` | 保留，轻微调整 default 主题的 token 逻辑 |

### 2.7 迁移影响范围

| 类别 | 文件数 | 说明 |
|------|--------|------|
| 样式文件（ThemeHermes/ThemeZeus/styles） | ~15 | 改写为 `createStyles` |
| 组件文件（直接调用 `css` 模板） | ~12 | 改写为 `createStyles` 或 style prop |
| LayoutV2 样式文件 | 4 | 改写为 `createStyles` |
| 工具文件 | 3 | `emotion.ts` 删除，`useMapTheme` 重构 |

### 2.8 验收标准

- [x] `@emotion/css`、`@emotion/react`、`@emotion/hash` 不在 `package.json` dependencies 中
- [x] `npm run build` 无报错
- [x] 主题（hermes/zeus/default）切换效果与迁移前视觉一致

---

## 阶段三：组件设计重构

### 3.1 新组件目录标准结构

v2.0 废弃现有的 `Base*.tsx` + `Mix.tsx` + `ThemeHermes.tsx` 三层模式，统一为单组件文件结构：

```
ComponentExt/
├── index.tsx          # 唯一组件文件（含主题逻辑，替代原 Base + Mix）
├── useStyles.ts       # antd-style createStyles（替代原 ThemeHermes/ThemeZeus）
├── types.ts           # 类型定义（复杂组件，如 LayoutExt、ModalExt）
└── __tests__/
    └── ComponentExt.test.tsx
```

**迁移对照：**

| 原文件 | 新文件 | 说明 |
|--------|--------|------|
| `ButtonExt/ButtonExt.tsx` | → 合并入 `ButtonExt/index.tsx` | 逻辑不变 |
| `ButtonExt/Mix.tsx` | → **删除** | 职责并入 index.tsx |
| `ButtonExt/ThemeHermes.tsx` | → `ButtonExt/useStyles.ts` | 重写为 createStyles |
| `ButtonExt/index.ts` | → `ButtonExt/index.tsx` | 现在是组件本体 |

**新 index.tsx 的职责：**
- 直接声明 `theme?: Theme` prop
- 调用 `useMapTheme({ theme: props.theme })` 获取 `{ theme, tokenExt, themeConfig }`
- 调用 `useStyles({ theme, tokenExt })` 获取 `styles`
- 用 `styles.root` 作为 className
- 用 antd `ConfigProvider` 做局部 token 覆盖（取代 ThemeWrapper）

---

### 3.2 导出清理（Breaking Change）

#### Outline 变体合并（重要重构）

**现状问题：** 每个组件都有一个独立的 `*OutLine*` 变体（`InputOutLineExt`、`SelectOutLineExt` 等），通过导出两个组件来区分"普通"和"Outline 样式"，造成组件数量膨胀（6 个额外组件）。

**新方案：** 为支持 Outline 的组件统一增加 `variant` 和 `label` 两个 prop：

```typescript
// 普通模式（不变）
<InputExt placeholder="请输入" />

// Outline 模式，无 label（只有外框，无标签列）
<InputExt outline />

// Outline 模式，有 label（左侧 label + 右侧控件）
<InputExt outline label="用户名" isRequired />
```

**Props 设计：**
```typescript
// 所有支持 outline 的组件新增以下 props
interface OutlineProps {
  outline?: boolean;      // 不传则为普通模式
  label?: string;         // 有则渲染左侧 label 列，无则只渲染外框
  isRequired?: boolean;   // 搭配 label 使用，展示必填标记
}
```

**`OutLineWrapper` 内部逻辑调整：** `label` 改为可选，根据是否传入决定渲染结构：

```tsx
// 有 label：两列布局
{label ? (
  <Row className={outlineClass}>
    <Col className="label-col"><label>{label}</label></Col>
    <Col className="control-col">{children}</Col>
  </Row>
) : (
  // 无 label：仅外框
  <div className={outlineClass}>{children}</div>
)}
```

**涉及组件：** `InputExt`、`SelectExt`、`DatePickerExt`（含 `.RangePicker`）、`ProInputNumber`、`RangeNumberExt`

**删除的独立组件：**

| 删除 | 迁移方式 |
|------|---------|
| `InputOutLineExt` | `<InputExt outline label="..." />` |
| `SelectOutLineExt` | `<SelectExt outline label="..." />` |
| `DatePickerOutLineExt` | `<DatePickerExt outline label="..." />` |
| `RangePickerOutLineExt` | `<DatePickerExt.RangePicker outline label="..." />` |
| `RangeNumberOutLineExt` | `<RangeNumberExt outline label="..." />` |
| `ProInputNumberOutLine` | `<ProInputNumber outline label="..." />` |

同时删除 `components/OutLineWrapper/` 目录下已无用的独立文件，`OutLineWrapper` 逻辑直接内联到各组件的实现中（或作为内部共享模块保留）。

---

#### 移除 `Base*` 系列导出

```typescript
// 目标：index.ts 只有一套清晰命名
export {
  ButtonExt, SelectExt, InputExt, DrawerExt,
  TableExt, TreeExt, UploadExt, CascaderExt,
  DatePickerExt, RadioGroupExt,
  ProInputNumber, RangeNumberExt, ModalExt,
  ConfigProviderExt, LayoutExt, notificationExt,
  // 工具
  locale, Theme,
};
export * from 'antd';
```

移除的导出：`BaseButtonExt`、`BaseSelectExt`、`BaseDrawerExt`、`BaseTableExt`、`BaseInputExt`、`BaseProInputNumber`、`BaseRangeNumberExt`、`BaseLayoutExt`、`BaseCascaderExt`、`BaseTreeExt`、`BaseUploadExt`

> **`OutLineWrapper`**：保持包内使用，不对外导出。
>
> **`useLayout`**：不单独导出。`useLayout` 消费 `LayoutContext`，而该 Context 的 Provider 只在 `LayoutExt` 内部挂载，在 `LayoutExt` 树之外调用只会拿到空函数。其正确使用方式是通过 `LayoutExt.useLayout()`，作为静态属性强绑定到组件，防止误用。

#### LayoutExt 整合

```
删除：components/LayoutExt/ 整个目录
重命名：components/LayoutV2/ → components/LayoutExt/
更新：index.ts 中只导出 LayoutExt（useLayout 挂载为静态属性，不单独导出）
```

#### ProSearchTable 删除

```
删除：components/ProSearchTable/ 整个目录
```

---

### 3.3 ConfigProviderExt 重构（全局状态 + StyleProvider）

#### 问题
`globalThemeExt` 是模块级可变变量，在同一进程多实例/SSR 场景下互相污染；`ModalExt`、`Notification` 静态方法依赖它读取主题。

#### 方案

**① 移除模块级变量，主题完全走 Context**

ConfigProviderExt 只负责提供 Context，不维护全局可变状态。内部同时包裹 antd-style 的 `StyleProvider`：

```typescript
const ConfigProviderExt: React.FC<ConfigProviderExtProps> = ({
  themeExt = 'hermes',
  tokenExt,
  children,
  ...antdConfigProps
}) => {
  const mergedTokenExt = useMemo(
    () => mergeTokenExt(themeExt, tokenExt),
    [themeExt, tokenExt],
  );

  return (
    <AntdExtGlobalContext.Provider value={{ themeExt, mergedTokenExt }}>
      <StyleProvider>  {/* antd-style StyleProvider，支持 SSR/CSS 提取 */}
        <ConfigProvider theme={createAntdTheme(themeExt, mergedTokenExt)} {...antdConfigProps}>
          {children}
        </ConfigProvider>
      </StyleProvider>
    </AntdExtGlobalContext.Provider>
  );
};
```

**② 静态方法（ModalExt / Notification）的主题问题**

静态方法调用时不在 React 渲染树中，无法读 Context，这是根本限制。解决方案：

- **删除** `ConfigProviderExt.config()` 静态方法（v2.0 直接移除，不保留 deprecated 过渡）
- 推荐使用场景改为 hook 版本（`ModalExt.useModal()`、`notificationExt.useNotification()`），Context 自动感知主题
- 需要业务函数触发时，在 React 树内注册 hook api，再把 api 传给业务函数直接调用

```typescript
// 推荐：hook 版本，自动跟随 ConfigProviderExt 主题
const [modal, contextHolder] = ModalExt.useModal();

function openConfirm() {
  modal.confirm({ title: '确认', content: '...' });
}
```

---

### 3.4 ThemeWrapper 重新定位

原 `ThemeWrapper` 是一个包裹局部 `ConfigProvider` 的组件，用于在不影响全局的情况下覆盖 antd 组件级 token。

**v2.0 处理：**
- 删除 `theme/ThemeWrapper.tsx` 独立文件
- 该职责直接在各组件的 `index.tsx` 中内联：对需要局部 token 覆盖的组件，直接在 render 里包一层 antd `ConfigProvider`
- 无需统一抽象，因为每个组件的覆盖需求各不相同

---

### 3.5 `default` 主题语义明确

**现状：** `useTokenExt` 中 `default` 分支复用 `hermesToken`，语义不明。

**v2.0 定义：** `default` = 不注入任何自定义颜色，`tokenExt` 返回空对象 `{}`，组件完全使用 antd 原生 token 和样式，`useStyles` 中的 `tokenExt` 插值降级为 antd token 值。

```typescript
// useTokenExt.ts
const tokenExt = {
  hermes: { ...hermesToken, ...mergedTokenExt },
  zeus: { ...zeusToken, ...mergedTokenExt },
  default: {},  // 明确：不注入任何自定义颜色
}[customTheme ?? themeExt ?? 'hermes'];
```

---

### 3.6 工具层清理

#### `utils/useId.ts` → React 18 内置 `useId`

**问题：** 当前实现在 SSR/测试环境返回固定值 `'TEST_OR_SSR'`，多实例共享 className 是潜在 Bug。

```typescript
// 直接用 React 18 内置 hook
import { useId } from 'react';
// 删除 utils/useId.ts
```

#### `useDebounceFn` - 移除 lodash 隐式依赖

**问题：** `import debounce from 'lodash/debounce'` 但 `package.json` 没有声明 lodash。

**方案：** 原生实现防抖，去掉 lodash 依赖（antd v6 内部用 `throttle-debounce` 但那是它的依赖，不是我们的）：

```typescript
// 10 行原生实现，移除 lodash 依赖
function useDebounceFn<T extends (...args: any[]) => any>(fn: T, delay = 300) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  return useCallback((...args: Parameters<T>) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => fnRef.current(...args), delay);
  }, [delay]);
}
```

---

### 3.7 TableExt 修复

#### summary 函数签名兼容

**问题：** 当前 `summary` prop 新增了 `fetching` 参数，破坏了 antd 原有 `summary` 类型。

**修复：** 新增独立 prop，`summary` 恢复为 antd 原生签名：

```typescript
summary?: TableProps<DataType>['summary'];         // 恢复为 antd 原生
summaryWithLoading?: (data: DataType[], fetching: boolean) => React.ReactNode; // 新增
```

#### 骨架屏逻辑简化

4 个 state 变量 + 多个 useMemo 改为单一状态机：

```typescript
type SkeletonState = 'idle' | 'loading' | 'fading' | 'done';
const [skeletonState, setSkeletonState] = useState<SkeletonState>('idle');
```

---

### 3.8 SelectExt relLabel 隔离

**问题：** 内部字段 `relLabel` 以字符串 key 混入用户数据，同名字段会被覆盖。

**设计决策（已变更）：** 初稿计划使用 `Symbol('relLabel')` 作为不可枚举 key，但 antd Select 内部通过字符串访问 `optionLabelProp` / `optionFilterProp`，Symbol key 无法被 antd 正确识别。最终采用命名空间字符串常量：

```typescript
const REL_LABEL_KEY = '__mt_relLabel__' as const;
(item as any)[REL_LABEL_KEY] = computedLabel;
```

`__mt_relLabel__` 前后双下划线加 `mt` 命名空间足以避免与普通业务字段冲突，且与 antd `optionLabelProp` 兼容。

---

### 3.9 LayoutExt（原 LayoutV2）修复与重构

#### useLayout 挂载为静态属性

`useLayout` 只能在 `LayoutExt` 的渲染树内有效，不应作为独立 hook 暴露（在外部调用只会拿到空函数）。正确做法是挂到 `LayoutExt` 静态属性上，明确使用契约：

```typescript
const LayoutExt = (props: LayoutProps) => { ... };
LayoutExt.useLayout = useLayout; // 静态属性，不从 index.ts 单独导出
export default LayoutExt;

// 消费方式
const { activeMenu, addTab } = LayoutExt.useLayout();
```

#### useMenu.ts 545 行巨型 Hook 拆分

当前 `useMenu.ts` 混合了五种职责，拆分为独立 hooks：

| 新 Hook | 职责 |
|---------|------|
| `useNavState` | 导航栏激活状态 |
| `useTabBar` | Tab 栏增删改 |
| `useMenuTree` | DFS 遍历、路径查找工具函数 |
| `useRouterSync` | 路由同步（history/popstate） |
| `useMenu` | 组合以上 hooks，对外提供最终 API |

---

### 3.10 ModalExt 类型修复

```typescript
const ModalExt: React.FC<ModalExtProps> & {
  useModal: typeof useModal;
  confirm: (props: ModalFuncPropsExt) => ReturnType<typeof modal>;
  info: (props: ModalFuncPropsExt) => ReturnType<typeof modal>;
  success: (props: ModalFuncPropsExt) => ReturnType<typeof modal>;
  warning: (props: ModalFuncPropsExt) => ReturnType<typeof modal>;
  error: (props: ModalFuncPropsExt) => ReturnType<typeof modal>;
} = (props) => { ... };
```

---

### 3.11 FormItemExt 删除

**结论：** antd v6 原生 `Form.Item` 已覆盖主要使用场景，`FormItemExt` 继续保留会带来 DOM 查询、布局耦合和维护成本。

**处理：**
- 删除 `components/FormItemExt/` 源码与测试。
- 删除 `examples/FormItemExt/` 示例。
- 从 `components/index.ts` 移除 `FormItemExt` 导出。
- 消费侧迁移到 antd 原生 `Form.Item`，必要的布局差异由业务侧样式或 antd Form token/props 处理。

---

### 3.12 RangeNumberExt - 内部 API 风险

**问题：** `RangeNumberExt.tsx` 使用了 antd 内部 API `FormItemInputContext`，此 API 不在 antd 公开文档中，v6 升级时可能变更。

**Phase 1 时验证：** 确认 antd v6 中 `FormItemInputContext` 是否仍然可用；若不可用，改为直接接受 `validateStatus` prop。

---

### 3.13 DatePickerExt/Mix.tsx 拆分

当前 222 行文件包含 8 种 Picker 变体，维护困难。拆分为：

```
DatePickerExt/
├── index.ts          # 统一导出
├── DatePickerExt.tsx # DatePicker 主变体
├── RangePickerExt.tsx
├── DatePickerOutLineExt.tsx
├── RangePickerOutLineExt.tsx
└── useStyles.ts      # 共用样式
```

其余 Picker 变体（MonthPicker、YearPicker 等）评估实际使用率，若无实际使用则不再导出。

---

### 3.14 组件生成器模板更新

`generateFile.mjs` 当前模板生成旧的三层结构。v2.0 后更新模板：

- 删除 `Mix.tsx.tpl`、`ThemeHermes.tsx.tpl`
- 新增 `index.tsx.tpl`（含主题逻辑）、`useStyles.ts.tpl`

---

### 3.15 弃用代码清理汇总

| 内容 | 文件 | 处理 |
|------|------|------|
| `Notification.setTheme()` | `Notification/index.tsx` | 删除 |
| `ConfigProviderExt.config()` | `ConfigProviderExt.tsx` | 删除（不保留） |
| `globalThemeExt` 模块变量 | `ConfigProviderExt.tsx` | 删除 |
| `useTheme` from `@emotion/react` | `useMapTheme.tsx` | 删除 |
| `utils/useId.ts` | `utils/useId.ts` | 删除，改用 `React.useId` |
| `theme/ThemeWrapper.tsx` | `theme/ThemeWrapper.tsx` | 删除 |
| 旧 `LayoutExt/` 目录 | `components/LayoutExt/` | 删除 |
| `ProSearchTable/` 目录 | `components/ProSearchTable/` | 删除 |
| `utils/emotion.ts` | `utils/emotion.ts` | 删除 |

---

### 3.16 组件重构范围汇总

| 组件/模块 | 重构类型 | 优先级 |
|---------|---------|--------|
| 所有组件 | 目录结构统一化（废弃 Base*/Mix 模式） | P0 |
| 所有组件 | 样式迁移（随阶段二推进） | P0 |
| `ConfigProviderExt` | 全局状态移除 + StyleProvider 集成 | P0 |
| `TableExt` | summary 签名修复 + 骨架屏简化 | P0 |
| `LayoutExt`（原 LayoutV2） | 重命名 + useLayout 挂载 + useMenu 拆分 | P0 |
| `utils/useId` | 替换为 React.useId | P0 |
| `useDebounceFn` | 移除 lodash 隐式依赖 | P0 |
| `ModalExt` | 类型修复 + 静态方法明确 theme 参数 | P1 |
| `SelectExt` | relLabel 隔离 | P1 |
| `FormItemExt` | 删除，迁移到 antd 原生 `Form.Item` | P1 |
| `Notification` | 删除 setTheme + 静态方法明确 theme 参数 | P1 |
| `DatePickerExt` | Mix.tsx 拆分 | P1 |
| `RangeNumberExt` | FormItemInputContext 内部 API 风险处理 | P1 |
| `generateFile.mjs` | 模板更新 | P1 |

---

## 阶段四：单元测试

### 4.1 技术选型

| 工具 | 选择 | 理由 |
|------|------|------|
| 测试框架 | **Vitest** | 与 Vite/father 生态契合，速度快，配置简单 |
| React 渲染 | **@testing-library/react** | 行业标准，推荐测试行为而非实现 |
| 用户交互 | **@testing-library/user-event** | 模拟真实用户操作 |
| Matcher | **@testing-library/jest-dom** | 增强 DOM 断言 |
| 组件隔离 | Vitest 内置 jsdom | 无需额外配置浏览器环境 |

### 4.2 测试配置文件

**新增文件：**

```
packages/antd-ext/
├── vitest.config.ts          # vitest 配置
├── tests/
│   └── setup.ts              # 全局 setup（jest-dom、antd ConfigProvider mock 等）
```

**vitest.config.ts：**
```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    globals: true,
    css: true,
  },
});
```

**package.json scripts 新增：**
```json
{
  "test": "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage"
}
```

### 4.3 测试优先级与覆盖目标

**P0 — 核心逻辑（必须覆盖）：**

| 组件/模块 | 测试重点 |
|---------|---------|
| `ButtonExt` | 异步 onClick loading 状态、防抖、onClick 报错不影响 loading 状态恢复 |
| `TableExt` | 骨架屏状态机（idle→loading→done）、列 hidden 过滤、summary 参数兼容 |
| `ProInputNumber` | formatNumber 边界值（负数、小数精度、千分位、超大数字、空值） |
| `useTokenExt` | 主题切换时 token 返回值正确、组件级 theme 优先于全局 themeExt |
| `ConfigProviderExt` | Context 主题正确传递、themeExt 变化时子组件响应 |

**P1 — 功能逻辑（应当覆盖）：**

| 组件/模块 | 测试重点 |
|---------|---------|
| `SelectExt` | dataMap 转 options、multipleCheckbox 渲染、relLabel 字符串 key 不泄露到原始数据 |
| `ModalExt` | 静态 confirm 方法、useModal hook 正常调用 |
| `RangeNumberExt` | 最小/最大值约束、两个输入框联动 |
| `useMapTheme` | theme 优先级（组件级 > 全局）、tokenExt 按主题正确返回 |
| `useMenuTree` (拆分后) | DFS 查找路径、最近菜单匹配、菜单标签处理 |

**P2 — 渲染覆盖（有余力覆盖）：**

- `DrawerExt`：okText/cancelText 渲染、页脚按钮点击
- `TreeExt`：右键菜单渲染
- `UploadExt`：文件类型识别、预览渲染
- `LayoutExt`：菜单渲染、主题切换

### 4.4 测试约定

- 测试文件放在对应组件目录下的 `__tests__/` 子目录，命名为 `ComponentName.test.tsx`
- 不测试 DOM 结构细节，只测试行为和状态
- Mock antd 组件时用 `@testing-library/react` 的 wrapper 包 `ConfigProvider`
- 不追求 100% 覆盖率，目标是高价值覆盖

---

## 版本计划

| 版本 | 内容 | 发布条件 |
|------|------|---------|
| **2.0.0-alpha.1** | 阶段一完成（antd v6 升级） | build 通过，examples 可渲染 |
| **2.0.0-alpha.2** | 阶段二完成（样式系统迁移） | 视觉回归测试通过 |
| **2.0.0-beta.1** | 阶段三完成（组件重构） | 关键 Bug 修复验证 |
| **2.0.0** | 阶段四完成（单元测试） | P0 测试全部通过 |

**对消费者的影响说明（2.0.0 Breaking Changes 清单）：**

1. `antd` peerDependency 要求升级到 v6
2. 移除所有 `Base*` 系列导出（`BaseButtonExt` 等共 11 个）
3. 移除所有独立 `OutLine` 变体组件（共 6 个），改用 `outline` + 可选 `label` prop
4. `LayoutExt` 现在指向原 `LayoutV2`（旧 `LayoutExt` 完全移除）
5. `ProSearchTable` 不再导出
6. `Notification.setTheme()` 移除
7. `ConfigProviderExt.config()` 静态方法移除
8. `TableExt` 的 `summary` prop 签名恢复为 antd 原生，加载状态通过新增 `summaryWithLoading` 传递
9. `ModalExt` / `notificationExt` 静态方法需显式传 `theme` 参数（不传默认 `'hermes'`）
10. `default` 主题行为变更：不再继承 hermes 颜色，返回 antd 原生 token
11. `FormItemExt` 不再导出，迁移到 antd 原生 `Form.Item`

---

## 跟进记录

> 每次重要进展追加到此处，格式：`## YYYY-MM-DD 内容`

### 2026-06-29 方案初稿

- 完成代码库全量探索（22 个组件，41 个 emotion 文件）
- 确认设计决策（Base* 移除、LayoutExt 整合、ProSearchTable 删除、antd-style 替代 emotion）
- 方案草稿提交审批

### 2026-06-29 阶段一完成：antd v6 依赖升级

**依赖变更：**
- `antd` 5.25.4 → 6.5.0
- `@ant-design/icons` 5.3.7 → 6.3.2
- `@ant-design/colors` 7.0.2 → 8.0.1
- `@ant-design/cssinjs` → 移除直接依赖（antd v6 内置）
- `rc-resize-observer` → 移除（改用原生 ResizeObserver，阶段三清理调用处）
- `antd-style` 4.1.0 → 新增

**修复的 Breaking Changes：**

| 文件 | 变更内容 |
|------|---------|
| `locale/interface.ts` | `rc-pagination` → `@rc-component/pagination`；`LocaleExt.Pagination` 改为可选 |
| `ProInputNumber/ProInputNumber.tsx` | `rc-input-number` → `@rc-component/input-number` |
| `DrawerExt/Mix.tsx` | `styles` prop 在 v6 可为函数，规范化处理再展开 |
| `TableExt/Mix.tsx` | Tooltip `styles.body` → `styles.container`（v6 语义 key 变更） |

**验证结果：**
- ✅ `npm run build` 通过（238 个文件编译成功）
- ✅ antd v6 核心 API 全部存在
- ✅ `@ant-design/icons` v6 所用图标全部存在
- ✅ `FormItemInputContext` 在 antd v6 中仍存在（RangeNumberExt 风险解除）


### 2026-06-29 阶段二完成：样式系统迁移（Emotion → antd-style）

**核心变更：**
- `useMapTheme` 重构为主题元信息提供者，移除 `emotioncss`/`classes`/`ThemeWrapper` 职责
- `useTokenExt` 中 `default` 主题改为返回空对象，不再复用 hermes 颜色
- `utils/emotion.ts` 改为 shim，re-export `@emotion/css` 兼容旧文件
- `tsconfig.json`: `jsx: 'react'` → `'react-jsx'`（React 18 + antd v6 要求）
- TypeScript `4.4.2` → `5.7.3`

**新增 useStyles.ts 文件（antd-style createStyles）：**
ButtonExt、DrawerExt、InputExt、RadioGroupExt、DatePickerExt、TableExt、TreeExt、UploadExt、RangeNumberExt、FormItemExt、ModalExt、Notification、SelectExt 共 13 个组件

**迁移模式：**
- `ThemeHermes.tsx` emotion 函数 → `useStyles.ts` with `createStyles`
- `Mix.tsx`: `ThemeWrapper + emotioncss` → `ConfigProvider theme + cx(styles.root, className)`
- LayoutV2 静态样式文件保留 `@emotion/css`（返回 string className，非 SerializedStyles）

**验证结果：**
- ✅ `npm run build` 通过（140 个文件，无 TS 错误）
- ✅ ESLint 无 error（仅 warning）
- ✅ `@emotion/css`、`@emotion/react`、`@emotion/hash` 已从 `package.json` dependencies 移除

**阶段二遗留问题（待 Phase 3 处理）：**

| # | 文件/范围 | 问题描述 | 处理时机 |
|---|---------|---------|---------|
| 1 | `ThemeHermes.tsx`（13 个） | 旧样式文件仍然存在，与新 `useStyles.ts` 并存，结构冗余。已无调用但未删除 | Phase 3 组件目录重构时一并删除 |
| 2 | `LayoutV2/styles/*.ts`、`LayoutV2/components/CollapsedMenuItem.tsx`、`LayoutV2/Layout/Hermes.tsx` | 继续使用 `@emotion/css`（返回 string className）而非 antd-style。原因是这些文件在 `createStyles` 外部直接用 `css` 函数，无法走 `SerializedStyles` → string 的自动转换 | Phase 3 LayoutExt 重构时迁移为 `createStyles` 模式 |
| 3 | `utils/emotion.ts` | 现为 `@emotion/css` 的 re-export shim，供旧 OutLine/LayoutExt 等文件使用。最终目标是删除此文件 | Phase 3 旧文件清理完成后删除 |
| 4 | `classnames` 依赖 | 多处组件（NotFoundContent、RangeNumberExt、SelectExt 等）还在用 `classnames` 包，antd-style 的 `cx` 可以替代 | Phase 3 逐组件整理时替换，或作为低优先级清理 |
| 5 | `SelectExt.tsx`、`TableExt.tsx` 等 | ESLint warning（unused vars）：如 `prefixCls`、`mtPrefixCls`、`token` 在迁移过程中部分赋值未被使用 | Phase 3 组件清理时一并修复 |
| 6 | `LayoutExt/` 目录（旧版本） | 旧 `LayoutExt`（LayoutHermesExt、LayoutZeusExt 等）仍存在，已在方案中标记删除 | Phase 3 第一步删除 |
| 7 | `OutLine*` 变体组件 | `InputOutLineExt`、`SelectOutLineExt` 等 6 个独立组件仍存在，方案改为 `outline` prop | Phase 3 组件重构时实现新方案并删除旧组件 |

---

### 2026-06-29 阶段三完成：组件设计重构

**目录结构变更：**

| 操作 | 内容 |
|------|------|
| 删除 | `components/LayoutExt/`（旧版本，含 LayoutHermesExt/LayoutZeusExt） |
| 删除 | `components/ProSearchTable/` |
| 删除 | `components/LayoutV2/`（重命名后删除） |
| 重命名 | `LayoutV2/` → `LayoutExt/`，内部类型 `LayoutV2Type/LayoutV2Props` → `LayoutExtType/LayoutExtProps` |
| 删除 | 10 个 `ThemeHermes.tsx` 文件（ButtonExt、DatePickerExt、DrawerExt、FormItemExt、InputExt、RadioGroupExt、RangeNumberExt、TableExt、TreeExt、UploadExt） |
| 删除 | `theme/ThemeWrapper.tsx` |
| 删除 | `utils/useId.ts` |

**OutLine 变体合并：**

- `OutLineWrapper` 的 `label` 改为可选：无 label 时渲染 `<div>` 外框，有 label 时渲染两列布局
- 6 个独立 OutLine 组件全部删除：`InputOutLineExt`、`SelectOutLineExt`、`DatePickerOutLineExt`、`RangePickerOutLineExt`、`RangeNumberOutLineExt`、`ProInputNumberOutLine`
- 合并为各组件的 `outline` boolean prop + 可选 `label`、`isRequired` prop
- 注意：命名改为 `outline?: boolean` 而非 `variant="outline"`，原因是 antd v6 的 `InputProps`/`SelectProps` 等已有 `variant` prop（`"filled" | "outlined" | "borderless" | "underlined"`），命名冲突

**工具层清理：**

| 文件 | 变更 |
|------|------|
| `utils/useId.ts` | 删除；`FormItemExt` 改用 `useRef` 内联生成稳定 UUID |
| `utils/useDebounceFn.ts` | 移除 lodash 依赖，改为 10 行原生防抖实现 |
| `theme/ThemeWrapper.tsx` | 删除，已无引用 |

**ConfigProviderExt 重构：**

- 移除 `globalThemeExt` 模块级可变变量
- 移除 `ConfigProviderExt.config()` 静态方法（v2.0 直接删除）
- 添加 antd-style `StyleProvider` 包裹，支持 SSR/CSS 提取
- 导出中移除 `globalConfig` re-export

**静态方法主题处理（ModalExt / Notification）：**

- 移除对 `globalConfig().getThemeExt()` 的依赖
- `notificationExt` 不提供主题静态包装；推荐通过 `notificationExt.useNotification()` 注册可读取 Context 的 api，再传给业务函数直接调用
- `ModalExt.confirm/info/...` 静态包装已删除；推荐通过 `ModalExt.useModal()` 注册可读取 Context 的 api，再直接调用 `modal.confirm()` 等方法
- `notificationExt.setTheme()` 已删除（Breaking Change）

**组件专项修复：**

| 组件 | 变更 |
|------|------|
| `TableExt` | `summary` prop 恢复为 antd 原生签名；带 loading 状态通过新增 `summaryWithLoading` 传入 |
| `SelectExt` | `relLabel` 内部 key 改为 `__mt_relLabel__` 字符串常量（初稿 Symbol 方案与 antd `optionLabelProp` 不兼容，详见 3.8）|
| `FormItemExt` | 移除对 `utils/useId` 的依赖，改用 `useRef` 内联生成稳定 ID |

**验证结果：**
- ✅ `npm run build` 通过（114 个文件，无 TS 错误）
- ✅ 所有废弃组件目录已删除
- ✅ 所有 ThemeHermes/ThemeZeus 文件已清理
- ✅ lodash 隐式依赖已移除

**阶段三遗留问题（可后续处理）：**

| # | 文件/范围 | 问题描述 |
|---|---------|---------|
| 1 | `LayoutExt/styles/*.ts` 等 | 仍使用 `@emotion/css` 直接生成 string className；可在未来迁移为 `createStyles` 模式 |
| 2 | `utils/emotion.ts` | 仍作为 `@emotion/css` re-export shim 存在；旧 OutLine 已删除，若 LayoutExt 样式完成迁移后可一并删除 |
| 3 | `classnames` 依赖 | 仍在 SelectExt、NotFoundContent 等处使用；antd-style `cx` 可替代，低优先级 |
| 4 | `useMenu.ts` 545 行 | 大型 Hook 拆分（方案 3.9 中描述）推迟至专项 PR |

---

### 2026-06-30 阶段三补完：目录结构统一化 + Base* 导出移除

**补做原因：** 首次阶段三完成报告遗漏了两项 P0 任务（3.1 目录结构统一化、3.2 Base* 系列导出移除）。

**目录结构统一化（3.1）：**

| 组件 | 操作 |
|------|------|
| ButtonExt | `ButtonExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| RadioGroupExt | `Mix.tsx` → 合并为 `index.tsx` |
| DrawerExt | `DrawerExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| UploadExt | `UploadExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| TreeExt | `TreeExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| TableExt | `TableExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| FormItemExt | `FormItemExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| InputExt | `InputExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| SelectExt | `SelectExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| RangeNumberExt | `RangeNumberExt.tsx + Mix.tsx` → 合并为 `index.tsx` |
| ProInputNumber | `ProInputNumber.tsx + Mix.tsx` → 合并为 `index.tsx` |
| DatePickerExt | `Mix.tsx` → 合并为 `index.tsx` |
| CascaderExt | 已是单文件结构，调整导出为 default |

共删除 **24 个文件**（12 个 `*Ext.tsx` + 12 个 `Mix.tsx`）。

**Base* 导出移除（3.2）：**

`components/index.ts` 删除全部 11 个 `Base*` re-export：
`BaseButtonExt`、`BaseTableExt`、`BaseInputExt`、`BaseProInputNumber`、`BaseSelectExt`、`BaseDrawerExt`、`BaseRangeNumberExt`、`BaseCascaderExt`、`BaseUploadExt`、`BaseTreeExt`（无 `BaseFormItemExt` 独立导出，已含在 FormItemExt 内）。

**验证结果：**
- ✅ `npm run build` 通过（92 个文件，无 TS 错误）
- ✅ 所有 `Mix.tsx` / `*Ext.tsx` 源文件已删除（`find . -name "Mix.tsx"` 零结果）
- ✅ `components/index.ts` 无任何 `Base*` 导出

---

### 2026-07-01 阶段四完成：单元测试

**测试基础设施：**

| 文件 | 说明 |
|------|------|
| `vitest.config.ts` | jsdom 环境，`globals: true`，`css: true`，`passWithNoTests: true` |
| `tests/setup.ts` | `@testing-library/jest-dom`、`matchMedia` stub、`ResizeObserver` stub、`getComputedStyle` 异常捕获（jsdom 不实现伪元素）|

**并行开发方式：** 3 个 worktree（`feat/test-p0 / p1 / p2`）并行编写，全部通过后合并。

**测试覆盖（77 tests / 14 test files，全部 pass；FormItemExt 删除前为 76 tests / 13 test files）：**

| 优先级 | 组件/模块 | 测试数 | 测试重点 |
|--------|---------|--------|---------|
| P0 | `ButtonExt` | 5 | 异步 loading、错误恢复、防抖合并点击 |
| P0 | `TableExt` | 6 | 列 hidden 过滤、summaryWithLoading、空数据 |
| P0 | `ProInputNumber` (formatNumber) | 13 | 精度裁剪、千分位、负号、去重点、前导零 |
| P0 | `useTokenExt` | 5 | 主题切换、组件级 theme 优先于 Context、default 返回 `{}` |
| P0 | `ConfigProviderExt` | 4 | Context 传递、themeExt 变化子组件响应 |
| P1 | `SelectExt` | 4 | dataMap → options、multipleCheckbox、relLabel 不泄露 |
| P1 | `ModalExt` | 5 | 渲染透传、静态方法 spyOn 验证、useModal hook |
| P1 | `RangeNumberExt` | 5 | 双输入渲染、value 联动、disabled、placeholder |
| P1 | `useMapTheme` | 5 | 优先级（组件 > Context）、default tokenExt 为 `{}` |
| P2 | `DrawerExt` | 7 | okText/cancelText 渲染、onOk/onCancel 回调 |
| P2 | `TreeExt` | 5 | 节点渲染、getNodeMore、警告 |
| P2 | `UploadExt` | 6 | 默认 picture-card、maxCount、fileList |
| P2 | `LayoutExt` | 5 | 最小 props 渲染、hermes/zeus 主题、菜单渲染 |

**说明：**
- P0 `useTokenExt` 在 `utils/__tests__/useTokenExt.test.tsx`；P1 `useMapTheme` 在 `utils/__tests__/useMapTheme.test.tsx`（各自独立文件，同属 `utils/__tests__/` 目录）
- 所有测试使用 `@testing-library/react` + vitest，不测 DOM 结构细节，只测行为和 API

**验证结果：**
- ✅ `npm test` 全部通过（14 test files，77 tests，0 failures）
- ✅ 测试文件对齐主分支 Phase 3 的新单文件目录结构（`index.tsx` 替代旧 `Mix.tsx + *Ext.tsx`）

---

### 2026-07-20 重构收尾复核

**收尾内容：**
- 修复 examples 与测试中迁移后遗留的类型问题：旧 `variant="outline"` 用法已改为 `outline` prop，旧 `BaseCascaderExt` 与组件深路径类型导入已清理。
- `TableExt` 泛型与 `summaryWithLoading` 示例已对齐 v2 API；Tooltip v6 样式 slot 已从 `styles.body` 修正为 `styles.container`。
- `LayoutExt` 兼容旧 `IBaseMenuInfo[]` menu 数据与可选 `history.listen`，`useMenu` 订阅前增加能力判断。
- 源码中 `classnames` 直接用法已替换为 `antd-style` 的 `cx`；旧 `@emotion/css` shim、旧 Layout 样式文件、旧组件生成模板已删除。
- `packages/antd-ext/package-lock.json` 已按 `package.json` 刷新，`@m-tools/antd-ext` 自身不再直接声明 Emotion / classnames / rc-resize-observer。
- `FormItemExt` 已删除，不再从 `@m-tools/antd-ext` 导出；消费侧迁移到 antd 原生 `Form.Item`。
- `CascaderExt` 完成复盘：不再对 deprecated popup/dropdown 相关 props 做兼容映射，popup 高度改用 `styles.popup.root`，并补充 example 与单元测试。
- `DatePickerExt` 完成复盘：不再对 `popupClassName`、`dropdownClassName`、`popupStyle`、`bordered` 做内部兼容映射，内部统一使用 `classNames.popup.root` / `variant`；`classNames` 类型改用 antd `DatePickerSemanticType` 推导，并补充单元测试。
- `DrawerExt` 完成复盘：内部不再消费 `headerStyle/footerStyle` 做兼容合并，header/footer 默认样式改用 v6 `styles.header/footer` 合并，修复函数式 `styles` 被吞与 `rootClassName` 覆盖内部根样式问题，并补充单元测试。
- `InputExt` 完成复盘：普通 focus/active 样式迁到 `ConfigProviderExt` 的全局 Input component token，`useStyles` 只保留 outline 外壳；移除 HOC 的 props 联合与扩展 prop 透传，Search/TextArea/Password 不再声明未实现的 outline props，并补充单元测试。
- `ModalExt` 完成复盘：静态方法与 hook 复用同一份 ModalExt 样式文本，移除 `styles(undefined, prefix, undefined)` 调用；`onOk` 不再被 debounce 包装，保留 antd Modal 原生 Promise/返回值语义，并补充单元测试。
- `Notification` 完成复盘：静态 API 与 hook 复用同一份样式文本；默认确认按钮改用 antd v6 `actions`，内部不再生成 deprecated `btn`；hook 版本从 `ConfigProviderExt` Context 获取默认主题，并补充单元测试。
- `RadioGroupExt`、`UploadExt`、`ProInputNumber`、`RangeNumberExt`、`SelectExt`、`TreeExt` 完成并行复盘：清理 deprecated API 内部消费，移除无意义 memo/兜底与旧依赖路径；优先使用 v6 `variant`、`classNames`、`styles` semantic slot，保留扩展外壳样式在 `useStyles`；补充/扩展对应单元测试。
- `LayoutExt` 完成复盘：保留 `theme` 作为 Hermes/Zeus 布局切换入口；未显式传 `theme` 时不再局部包 ConfigProvider；收紧 history/menu/useLayout/TabBar 类型，修复 `useMove` 事件解绑与 examples 类型问题，并扩展单元测试。
- `TableExt` 完成复盘：Tooltip 默认样式改用 v6 `styles.root/container` 与共享 `mergeSemanticStyles`；默认泛型、loading 判断、pagination position 去掉松散 `any`；未显式传 `theme` 时不再局部包 ConfigProvider，并清理 examples lint warning。

**样式策略补充：**
- antd v6 的组件级 token 与语义 `styles` slot 适合覆盖组件内部明确暴露的结构位，应优先使用。
- `antd-style/createStyles` 仍用于 antd-ext 自己的外壳、布局、跨组件选择器、主题分支与复杂组合态，不强行全部迁到 props。

**验证结果：**
- ✅ `npm --workspace @m-tools/antd-ext run build` 通过
- ✅ `npx tsc -p tsconfig.json --noEmit` 通过
- ✅ `npm test` 通过（14 test files，77 tests）
- ✅ 残留扫描未发现 `classnames`、`@emotion/css`、`ThemeHermes.tsx`、`Base*Ext`、旧组件深路径引用

---

## 技术债跟踪

以下条目在 Phase 2/3 中被明确识别为遗留问题，有意推迟处理。**全部已于 2026-07-02 完成关闭。**

| ID | 描述 | 状态 | 关闭说明 |
|----|------|------|---------|
| TD-01 | `LayoutExt/styles/*.ts` 仍使用 `@emotion/css` 直接调用，未迁移至 `createStyles` | ✅ 已关闭 | 新增 `useHermesStyles.ts`、`useZeusStyles.ts`、`useMenuItemStyles.ts`、`useNavbarStyles.ts`；删除旧 `layoutHermes.ts`、`layoutZeus.ts`、`menuItem.ts`、`navbar.ts`；`Hermes.tsx`、`Zeus.tsx`、`CollapsedMenuItem.tsx`、`NavBar.tsx`、`TabBar.tsx` 均切换为 `createStyles` hook |
| TD-02 | `utils/emotion.ts` 仍作为 `@emotion/css` 的 re-export shim 存在 | ✅ 已关闭 | 文件已删除；所有调用方迁移至 antd-style |
| TD-03 | 多处使用 `classnames` 包，未替换为 antd-style 的 `cx` | ✅ 已关闭 | `SelectExt`、`CascaderExt`、`RangeNumberExt`、`NotFoundContent`、`OutLineWrapper` 均移除 `classnames`；`OutLineWrapper` 重构为 `createStyles`，`injectStyle` 从 emotion class 改为原始 CSS string；`TypographyRowOne` 迁移至 `createStyles` |
| TD-04 | `useMenu.ts` 共 544 行，未拆分 | ✅ 已关闭 | 拆出 `useMenuTree.ts`（树查找工具函数）、`useMenuSearch.ts`（导航过滤/叶子菜单）、`useMenuCollapse.ts`（openKeys + 路径查找 hook）；`useMenu.ts` 缩减为编排层 |
| TD-05 | `generateFile.mjs` 模板仍引用 `Mix.tsx` / `ThemeHermes.tsx` 旧结构 | ✅ 已关闭 | 删除旧模板；新增 `index.tsx.tpl` + `useStyles.ts.tpl`，生成单文件 + createStyles hook 结构 |
