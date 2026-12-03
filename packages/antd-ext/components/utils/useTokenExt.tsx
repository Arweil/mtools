import type { ThemeConfig } from 'antd';
import { theme as antdTheme } from 'antd';
import { useContext, useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { AntdExtGlobalContext } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import { createThemeConfig, resolveTheme, resolveTokenExt } from './theme';

export interface UseTokenExtResult {
  theme?: Theme;
  tokenExt: Partial<ThemeColor>;
  token: ReturnType<typeof antdTheme.useToken>['token'];
  themeConfig: ThemeConfig;
}

export default function useTokenExt(customTheme?: Theme): UseTokenExtResult {
  const { themeExt, tokenExt: rawTokenExt } = useContext(AntdExtGlobalContext);
  const { token } = antdTheme.useToken();

  const theme = resolveTheme(customTheme, themeExt);
  const tokenExt = useMemo(() => resolveTokenExt(theme, rawTokenExt), [theme, rawTokenExt]);
  const themeConfig = useMemo(() => createThemeConfig(theme, tokenExt), [theme, tokenExt]);

  return { theme, tokenExt, token, themeConfig };
}
