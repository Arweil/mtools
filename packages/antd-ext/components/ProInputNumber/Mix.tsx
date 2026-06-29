import { ConfigProvider } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import { useMapTheme } from '../utils';
import type { ProInputNumberProps } from './ProInputNumber';
import ProInputNumber from './ProInputNumber';
import type { ProInputNumberOutLineProps } from './ProInputNumberOutLine';
import ProInputNumberOutLine from './ProInputNumberOutLine';

export interface ProInputNumberMixinProps extends ProInputNumberProps {
  theme?: Theme;
}

export function MixinProInputNumber(props: ProInputNumberMixinProps) {
  const { className, theme, ...restProps } = props;
  const { themeConfig } = useMapTheme({ theme });

  return (
    <ConfigProvider theme={themeConfig}>
      <ProInputNumber className={className} {...restProps} />
    </ConfigProvider>
  );
}

export interface ProInputNumberOutLineMixinProps extends ProInputNumberOutLineProps {
  theme?: Theme;
}

export function MixinProInputNumberOutLine(props: ProInputNumberOutLineMixinProps) {
  const { className, theme, ...restProps } = props;
  const { themeConfig } = useMapTheme({ theme });

  return (
    <ConfigProvider theme={themeConfig}>
      <ProInputNumberOutLine className={className} {...restProps} />
    </ConfigProvider>
  );
}
