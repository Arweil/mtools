import { ConfigProvider } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import type { LayoutExtProps } from './LayoutHermesExt';
import LayoutHermesExt from './LayoutHermesExt';
import LayoutZeusExt from './LayoutZeusExt';

export interface LayoutExtMixinProps extends LayoutExtProps {
  theme?: Theme;
}

export default function Mixin(props: LayoutExtMixinProps) {
  const { theme: customTheme, ...restProps } = props;
  const { themeConfig, theme } = useMapTheme({ theme: customTheme });

  return (
    <ConfigProvider theme={themeConfig}>
      {theme === 'zeus' ? <LayoutZeusExt {...restProps} /> : <LayoutHermesExt {...restProps} />}
    </ConfigProvider>
  );
}
