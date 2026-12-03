import { createStyles } from 'antd-style';
import type { ThemeColor } from '../theme/type';
import { mtPrefixCls } from '../utils/config';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      --mt-tree-switcher-color: ${tokenExt.colorBlackL3 ?? 'rgba(0, 0, 0, 0.45)'};
      --mt-tree-more-color: ${tokenExt.colorBlackL3 ?? 'rgba(0, 0, 0, 0.45)'};
      --mt-tree-more-hover-color: ${tokenExt.colorPrimaryL1 ?? '#1677ff'};

      .${prefixCls}-tree-switcher {
        color: var(--mt-tree-switcher-color);
      }
      .${prefixCls}-${mtPrefixCls}-tree-more {
        display: none;
        margin-left: 4px;
        color: var(--mt-tree-more-color);
        font-size: 16px;
        cursor: pointer;
        &:hover {
          color: var(--mt-tree-more-hover-color);
        }
      }
      .${prefixCls}-tree-treenode:hover {
        .${prefixCls}-${mtPrefixCls}-tree-more {
          display: inline-flex;
        }
      }
      /* 菜单打开时：more 按钮保持显示、节点保持 hover 高亮，避免鼠标移入菜单后丢失归属 */
      .${prefixCls}-${mtPrefixCls}-tree-more-open {
        display: inline-flex;
      }
      .${prefixCls}-tree-treenode:has(.${prefixCls}-${mtPrefixCls}-tree-more-open)
        .${prefixCls}-tree-node-content-wrapper {
        background: ${tokenExt.colorWeakPrimary ?? '#f5f5f5'};
      }
    `,
  }),
);

export default useStyles;
