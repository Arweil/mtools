import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { theme, tokenExt }: { theme?: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: !theme
      ? css``
      : css`
          &.${prefixCls}-drawer {
            .${prefixCls}-drawer-mask {
              background: rgba(0, 0, 0, 0.06);
            }
            .${prefixCls}-drawer-header {
              padding: 20px;
              border-bottom: 1px solid ${tokenExt.colorGreyL2};
            }
            .${prefixCls}-drawer-title {
              color: ${tokenExt.colorBlackL1};
              font-weight: 600;
              font-size: 16px;
              line-height: 22px;
            }
            .${prefixCls}-drawer-close {
              padding-left: 8px;
              color: ${tokenExt.colorBlackL4};
              font-size: 14px;
            }
            .${prefixCls}-drawer-body {
              padding: 20px;
            }
            .${prefixCls}-drawer-footer {
              display: flex;
              gap: 8px;
              align-items: center;
              justify-content: flex-end;
              padding-right: 20px;
            }
          }
        `,
    footerActions: css`
      text-align: right;
    `,
    close: !theme
      ? css``
      : css`
          padding-left: 8px;
          color: ${tokenExt.colorBlackL4};
          font-size: 14px;
        `,
  }),
);

export default useStyles;
