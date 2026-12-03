import { createStyles } from 'antd-style';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { tokenExt: Partial<ThemeColor> }) => ({
    button: css`
      --mt-radio-button-color: ${tokenExt.colorBlackL2 ?? 'rgba(0, 0, 0, 0.65)'};
      --mt-radio-button-bg: ${tokenExt.colorGreyL5 ?? '#f5f5f5'};
      --mt-radio-button-hover-color: ${tokenExt.colorPrimaryL2 ?? '#4096ff'};
      --mt-radio-button-checked-color: ${tokenExt.colorPrimaryL1 ?? '#1677ff'};
      --mt-radio-button-checked-bg: ${tokenExt.colorWeakPrimary ?? '#e6f4ff'};
      --mt-radio-button-disabled-color: ${tokenExt.colorWhite ?? '#fff'};
      --mt-radio-button-disabled-bg: ${tokenExt.colorGreyL1 ?? 'rgba(0, 0, 0, 0.04)'};

      .${prefixCls}-radio-button-wrapper {
        min-width: 80px;
        margin-right: 2px;
        color: var(--mt-radio-button-color);
        text-align: center;
        background: var(--mt-radio-button-bg);
        border: 0;

        &:first-child {
          border-inline-start: 0;
        }

        &:last-child {
          margin-right: 0;
        }

        &:hover {
          color: var(--mt-radio-button-hover-color);
        }

        &.${prefixCls}-radio-button-wrapper-checked {
          &:not(.${prefixCls}-radio-button-wrapper-disabled) {
            color: var(--mt-radio-button-checked-color);
            background: var(--mt-radio-button-checked-bg);
            border-color: var(--mt-radio-button-checked-bg);
          }
        }
        &.${prefixCls}-radio-button-wrapper-disabled {
          color: var(--mt-radio-button-disabled-color);
          background: var(--mt-radio-button-disabled-bg);
        }
      }
    `,
  }),
);

export default useStyles;
