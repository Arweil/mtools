import type { ThemeConfig } from 'antd';
import { ConfigProvider, theme as antdTheme } from 'antd';
import { useContext, useMemo } from 'react';
import { createHermesTheme, mergeTheme } from '.';
import type { Theme } from '../ConfigProviderExt/context';
import { AntdExtGlobalContext } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import useTokenExt from './useTokenExt';

export default function useMapTheme(props: { theme?: Theme }) {
  const { theme: customTheme } = props;
  const { themeExt } = useContext(AntdExtGlobalContext);
  const { useToken } = antdTheme;
  const { token } = useToken();
  const { getPrefixCls } = useContext(ConfigProvider.ConfigContext);

  const finTheme: Theme = customTheme || themeExt;
  const tokenExt = useTokenExt(finTheme);
  const prefix = useMemo(() => getPrefixCls(), [getPrefixCls]);

  const themeConfig = useMemo<ThemeConfig>(() => {
    // createHermesTheme needs full ThemeColor; cast since tokenExt is Partial for 'default' only
    const fullTokenExt = tokenExt as ThemeColor;
    return {
      hermes: mergeTheme(createHermesTheme(fullTokenExt), {}),
      zeus: mergeTheme(createHermesTheme(fullTokenExt), {}),
      default: {},
    }[finTheme];
  }, [finTheme, tokenExt]);

  return {
    theme: finTheme,
    tokenExt,
    token,
    themeConfig,
    prefix,
  };
}
