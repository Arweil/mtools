import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ token, css, prefixCls }, { tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      .${prefixCls}-picker-input > input,
      &.${prefixCls}-picker .${prefixCls}-picker-input > input {
        color: ${tokenExt.colorBlackL1};
      }
    `,
    popup: css`
      .${prefixCls}-picker-year-panel,
        .${prefixCls}-picker-quarter-panel,
        .${prefixCls}-picker-month-panel {
        .${prefixCls}-picker-cell-inner {
          width: 64px;
          height: 48px;
          line-height: 48px;
        }
      }
      .${prefixCls}-picker-range-arrow::after {
        border-color: ${tokenExt.colorGreyL3} ${tokenExt.colorGreyL3} transparent transparent;
      }
    `,
  }),
);

export default useStyles;
