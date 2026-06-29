import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import { mtPrefixCls } from '../utils/config';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      .${prefixCls}-tree-switcher {
        color: ${tokenExt.colorBlackL3};
      }
      .${prefixCls}-tree-node-content-wrapper {
        &:hover {
          background: ${tokenExt.colorWeakPrimary};
        }
        &.${prefixCls}-tree-node-selected {
          background: ${tokenExt.colorWeakPrimary};
        }
      }
      .${prefixCls}-tree-checkbox-checked .${prefixCls}-tree-checkbox-inner {
        background: ${tokenExt.colorPrimaryL1};
        border-color: ${tokenExt.colorPrimaryL1};
      }
      .${prefixCls}-${mtPrefixCls}-tree-more {
        display: none;
        margin-left: 4px;
        color: ${tokenExt.colorBlackL3};
        font-size: 16px;
        cursor: pointer;
        &:hover {
          color: ${tokenExt.colorPrimaryL1};
        }
      }
      .${prefixCls}-tree-treenode:hover {
        .${prefixCls}-${mtPrefixCls}-tree-more {
          display: inline-flex;
        }
      }
    `,
  }),
);

export default useStyles;
