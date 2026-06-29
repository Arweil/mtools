import { ConfigProvider } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import type { ButtonExtProps } from './ButtonExt';
import ButtonExt from './ButtonExt';
import useStyles from './useStyles';

export interface ButtonExtMixinProps extends ButtonExtProps {
  theme?: Theme;
}

export default function Mixin(props: ButtonExtMixinProps) {
  const { className, theme, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig} autoInsertSpaceInButton={finTheme !== 'hermes'}>
      <ButtonExt className={cx(styles.root, className)} {...restProps} />
    </ConfigProvider>
  );
}
