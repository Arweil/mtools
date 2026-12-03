import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

export const useBaseStyles = createStyles(
  (
    { css, token: antdToken, prefixCls },
    { mtPrefixCls, injectCSS }: { mtPrefixCls: string; injectCSS: string },
  ) => ({
    root: css`
      border: 1px solid ${antdToken.colorBorder};
      border-radius: 4px;
      padding-left: 13px;

      .${prefixCls}-form-item-label {
        min-width: 70px;
        height: 30px;
        text-align: right;
        > label {
          height: 30px;
          line-height: 30px;
          &.${prefixCls}-form-item-required::before {
            display: inline-block;
            color: ${antdToken.colorError};
            font-size: ${antdToken.fontSize}px;
            font-family: sans-serif;
            line-height: 1;
            content: '*';
            margin-inline-end: ${antdToken.marginXXS}px;
          }
          &::after {
            position: relative;
            content: ':';
            margin-block: 0;
            margin-inline-start: 2px;
            margin-inline-end: 8px;
          }
        }
      }

      .${prefixCls}-${mtPrefixCls}-outline-control {
        flex: 1 1 0;
      }

      &:focus-within:not(.${prefixCls}-${mtPrefixCls}-outline-disabled) {
        border: 1px solid ${antdToken.colorPrimaryActive};
      }

      &:hover:not(.${prefixCls}-${mtPrefixCls}-outline-disabled) {
        border: 1px solid ${antdToken.colorPrimaryHover};
      }

      &.${prefixCls}-${mtPrefixCls}-outline-disabled {
        background-color: ${antdToken.colorBgContainerDisabled};
        .ant-form-item-label {
          & > label {
            color: ${antdToken.colorTextDisabled};
          }
        }
      }

      ${injectCSS}
    `,
  }),
);

const useStyles = createStyles(
  ({ css, prefixCls }, { theme, tokenExt }: { theme?: Theme; tokenExt: Partial<ThemeColor> }) => ({
    themeLabel: !theme
      ? css``
      : css`
          .${prefixCls}-form-item-label {
            > label {
              color: ${tokenExt.colorBlackL3};
            }
          }
        `,
  }),
);

export default useStyles;
