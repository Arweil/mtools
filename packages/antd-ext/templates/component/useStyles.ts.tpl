import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, _params: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      /* {{{compName}}} styles */
    `,
  }),
);

export default useStyles;
