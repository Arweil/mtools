import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import { mtPrefixCls } from '../utils/config';

const useStyles = createStyles(
  ({ css, prefixCls }, { theme, tokenExt }: { theme?: Theme; tokenExt: Partial<ThemeColor> }) => ({
    // Applied to the RangeNumberExt wrapper className (on top of base getRangeNumberStyle)
    root: !theme
      ? css``
      : css`
          &:not(
              .${prefixCls}-${mtPrefixCls}-number-range-disabled,
                .${prefixCls}-${mtPrefixCls}-number-range-borderless,
                .${prefixCls}-${mtPrefixCls}-number-range-success,
                .${prefixCls}-${mtPrefixCls}-number-range-error,
                .${prefixCls}-${mtPrefixCls}-number-range-warning,
                .${prefixCls}-${mtPrefixCls}-number-range-validating
            ) {
            &:focus-within {
              border: 1px solid ${tokenExt.colorPrimaryL3};
            }
          }
        `,
    // Outline variant: color override for input text
    outline: !theme
      ? css``
      : css`
          .${prefixCls}-input-number-input {
            color: ${tokenExt.colorBlackL1};
          }
        `,
  }),
);

export default useStyles;
