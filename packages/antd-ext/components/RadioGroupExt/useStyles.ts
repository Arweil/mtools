import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      .${prefixCls}-radio-button-wrapper {
        color: ${tokenExt.colorBlackL2};
        background: ${tokenExt.colorGreyL5};
        border-color: ${tokenExt.colorGreyL1};
        &:not(.${prefixCls}-radio-button-wrapper-disabled) {
          &::before {
            background: ${tokenExt.colorGreyL1} !important;
          }
          &:hover {
            color: ${tokenExt.colorPrimaryL1};
          }
        }
        &.${prefixCls}-radio-button-wrapper-checked {
          &:not(.${prefixCls}-radio-button-wrapper-disabled) {
            color: ${tokenExt.colorPrimaryL1};
            background: ${tokenExt.colorWeakPrimary};
            border-color: ${tokenExt.colorPrimaryL1};
            &::before {
              background: ${tokenExt.colorPrimaryL1} !important;
            }
          }
        }
        &.${prefixCls}-radio-button-wrapper-disabled {
          color: ${tokenExt.colorBlackL4};
          background: ${tokenExt.colorGreyL1};
        }
      }
    `,
  }),
);

export default useStyles;
