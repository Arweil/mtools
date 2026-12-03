import { TinyColor } from '@ctrl/tinycolor';
import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

// 仅保留 antd Button componentToken 无法覆盖的样式
const useStyles = createStyles(
  ({ css, prefixCls }, { theme, tokenExt }: { theme?: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: !theme
      ? css``
      : css`
          min-width: 74px;

          /* link 按钮不应受 min-width 约束 */
          &.${prefixCls}-btn-link {
            min-width: initial;
          }

          /* primary ghost：hover/active 背景色、disabled 无对应 token */
          &.${prefixCls}-btn-primary {
            &.${prefixCls}-btn-background-ghost {
              &:not(:disabled) {
                &:hover {
                  background: ${tokenExt.colorWeakPrimary};
                }
                &:active {
                  background: ${new TinyColor(tokenExt.colorPrimaryL1 ?? '#3370FF')
                    .setAlpha(0.16)
                    .toRgbString()};
                }
              }
              &:disabled {
                color: ${tokenExt.colorGreyL1};
                background: ${tokenExt.colorWhite};
                border-color: ${tokenExt.colorGreyL1};
              }
            }
          }
        `,
  }),
);

export default useStyles;
