import { ConfigProvider } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import type { UploadExtProps } from './UploadExt';
import UploadExt from './UploadExt';
import useStyles from './useStyles';

export interface UploadExtMixinProps extends UploadExtProps {
  theme?: Theme;
}

export default function Mixin(props: UploadExtMixinProps) {
  const { className, theme, ...restProps } = props;
  const { themeConfig, tokenExt, theme: customTheme } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: customTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      <UploadExt className={cx(styles.root, className)} {...restProps} />
    </ConfigProvider>
  );
}
