import { ConfigProvider } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import { useMapTheme } from '../utils';
import type { RangeNumberExtProps } from './RangeNumberExt';
import RangeNumberExt from './RangeNumberExt';
import type { RangeNumberOutLineExtProps } from './RangeNumberOutLineExt';
import RangeNumberOutLineExt from './RangeNumberOutLineExt';
import useStyles from './useStyles';

export interface RangeNumberExtMixProps extends RangeNumberExtProps {
  theme?: Theme;
}

export function MixinRangeNumberExt(props: RangeNumberExtMixProps) {
  const { className, theme, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      <RangeNumberExt {...restProps} className={cx(styles.root, className)} />
    </ConfigProvider>
  );
}

export interface RangeNumberOutLineExtMixProps extends RangeNumberOutLineExtProps {
  theme?: Theme;
}

export function MixinRangeNumberOutLineExt(props: RangeNumberOutLineExtMixProps) {
  const { className, theme, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      <RangeNumberOutLineExt {...restProps} className={cx(styles.outline, className)} />
    </ConfigProvider>
  );
}
