import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { theme, tokenExt }: { theme?: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: !theme
      ? css``
      : css`
          .${prefixCls}-picker-input > input,
          &.${prefixCls}-picker .${prefixCls}-picker-input > input {
            color: ${tokenExt.colorBlackL1};
          }
        `,
    popup: !theme
      ? css``
      : css`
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
    outline: !theme
      ? css``
      : css`
          && .${prefixCls}-form-item-label > label {
            color: ${tokenExt.colorBlackL3};
          }
        `,
  }),
);

export default useStyles;
