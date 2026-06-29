import { TinyColor } from '@ctrl/tinycolor';
import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      min-width: 74px;
      &.${prefixCls}-btn-default {
        &.${prefixCls}-btn-background-ghost {
          &:not(:disabled) {
            color: ${tokenExt.colorBlackL1};
            border-color: ${tokenExt.colorGreyL1};
            &:hover {
              background: ${tokenExt.colorGreyL5};
            }
            &:active {
              background: ${tokenExt.colorGreyL3};
            }
          }
        }
      }
      &.${prefixCls}-btn-primary {
        &.${prefixCls}-btn-background-ghost {
          &:not(:disabled) {
            color: ${tokenExt.colorPrimaryL1};
            border-color: ${tokenExt.colorPrimaryL1};
            &:hover {
              color: ${tokenExt.colorPrimaryL2};
              background: transparent;
              border-color: ${tokenExt.colorPrimaryL2};
            }
            &:active {
              color: ${tokenExt.colorPrimaryL3};
              background: transparent;
              border-color: ${tokenExt.colorPrimaryL3};
            }
          }
        }
        &:disabled {
          color: ${tokenExt.colorWhite};
          background: ${tokenExt.colorGreyL1};
          border-color: ${tokenExt.colorGreyL1};
        }
        &:not(:disabled) {
          &:hover {
            background: ${tokenExt.colorPrimaryL2};
            border-color: ${tokenExt.colorPrimaryL2};
          }
          &:active {
            background: ${tokenExt.colorPrimaryL3};
            border-color: ${tokenExt.colorPrimaryL3};
          }
        }
      }
      &.${prefixCls}-btn-link {
        &:not(:disabled) {
          color: ${tokenExt.colorPrimaryL1};
          &:hover {
            color: ${tokenExt.colorPrimaryL2};
          }
          &:active {
            color: ${tokenExt.colorPrimaryL3};
          }
        }
        &:disabled {
          color: ${tokenExt.colorBlackL4};
        }
      }
      &.${prefixCls}-btn-text {
        &:not(:disabled) {
          color: ${tokenExt.colorBlackL1};
          &:hover {
            background: ${tokenExt.colorGreyL5};
          }
          &:active {
            background: ${tokenExt.colorGreyL3};
          }
        }
      }
      &.${prefixCls}-btn-default {
        &:not(:disabled) {
          color: ${tokenExt.colorBlackL1};
          border-color: ${tokenExt.colorGreyL1};
          &:hover {
            color: ${tokenExt.colorPrimaryL1};
            background: ${new TinyColor(tokenExt.colorPrimaryL1 ?? '#3370FF')
              .setAlpha(0.04)
              .toRgbString()};
            border-color: ${tokenExt.colorPrimaryL1};
          }
          &:active {
            color: ${tokenExt.colorPrimaryL3};
            background: ${new TinyColor(tokenExt.colorPrimaryL1 ?? '#3370FF')
              .setAlpha(0.1)
              .toRgbString()};
            border-color: ${tokenExt.colorPrimaryL3};
          }
        }
      }
    `,
  }),
);

export default useStyles;
