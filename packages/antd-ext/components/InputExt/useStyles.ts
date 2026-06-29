import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    // Standard input styles
    root: css`
      .${prefixCls}-input-affix-wrapper:focus,
        .${prefixCls}-input-affix-wrapper-focused,
        .${prefixCls}-input:focus,
        .${prefixCls}-input-focused {
        border-color: ${tokenExt.colorPrimaryL3};
        box-shadow: none;
      }
      &.${prefixCls}-input-affix-wrapper:focus,
        &.${prefixCls}-input-affix-wrapper-focused,
        &.${prefixCls}-input:focus,
        &.${prefixCls}-input-focused {
        border-color: ${tokenExt.colorPrimaryL3};
        box-shadow: none;
      }
      &.${prefixCls}-input-affix-wrapper-disabled {
        background: ${tokenExt.colorGreyL3};
        border-color: ${tokenExt.colorGreyL1};
        input.${prefixCls}-input {
          background: ${tokenExt.colorGreyL3};
        }
      }
    `,
    // Outline variant styles
    outline: css`
      padding: 0;
      input.${prefixCls}-input {
        padding: 4px 13px;
      }
      .${prefixCls}-input-suffix {
        margin-inline-end: 8px;
      }
    `,
  }),
);

export default useStyles;
