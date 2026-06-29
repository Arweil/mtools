import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import { mtPrefixCls } from '../utils/config';

const useStyles = createStyles(
  ({ token, css, prefixCls }, _params: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    // Applied as popupClassName
    popup: css`
      min-height: 148px;

      .${prefixCls}-${mtPrefixCls}-select-item-wrapper {
        display: flex;
        align-items: center;
      }

      .${prefixCls}-${mtPrefixCls}-select-checkbox {
        margin-inline-end: ${token.marginXS}px;
      }

      .${prefixCls}-select-item-option-selected {
        .${prefixCls}-${mtPrefixCls}-select-checkbox-inner {
          background-color: ${token.colorPrimary};
          border-color: ${token.colorPrimary};

          &::after {
            position: absolute;
            top: 50%;
            display: block;
            box-sizing: border-box;
            width: ${(token.controlInteractiveSize / 14) * 5}px;
            height: ${(token.controlInteractiveSize / 14) * 8}px;
            border: ${token.lineWidthBold}px solid ${token.colorWhite};
            border-top: 0;
            transform: rotate(45deg) scale(1) translate(-50%, -50%);
            content: '';
            border-inline-start: 0;
            inset-inline-start: 21.5%;
          }
        }
      }

      .${prefixCls}-select-item-option-disabled {
        .${prefixCls}-${mtPrefixCls}-select-checkbox-inner {
          background: ${token.colorBgContainerDisabled};
          border-color: ${token.colorBorder};

          &::after {
            border-color: ${token.colorTextDisabled};
          }
        }
      }

      .${prefixCls}-${mtPrefixCls}-select-checkbox-inner {
        position: relative;
        display: block;
        width: ${token.controlInteractiveSize}px;
        height: ${token.controlInteractiveSize}px;
        background-color: ${token.colorBgContainer};
        border: ${token.lineWidth}px solid ${token.colorBorder};
        border-radius: ${token.borderRadiusSM}px;

        &:hover {
          border-color: ${token.colorPrimary};
        }
      }

      .${prefixCls}-${mtPrefixCls}-select-content {
        overflow: hidden;
      }
    `,
  }),
);

export default useStyles;
