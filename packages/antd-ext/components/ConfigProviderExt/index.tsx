import { ConfigProvider } from 'antd';
import { StyleProvider } from 'antd-style';
import type { ConfigProviderProps } from 'antd/es/config-provider';
import React, { useMemo } from 'react';
import type { ThemeColor } from '../theme/type';
import { createThemeConfig, resolveTokenExt } from '../utils';
import type { Theme } from './context';
import { AntdExtGlobalContext } from './context';

export interface ConfigProviderExtProps extends ConfigProviderProps {
  children?: React.ReactNode;
  themeExt?: Theme;
  tokenExt?: Partial<ThemeColor>;
}

export default function ConfigProviderExt(props: ConfigProviderExtProps) {
  const { children, themeExt, tokenExt, theme: userTheme, ...restConfigProviderProps } = props;

  const resolvedTokenExt = useMemo(() => resolveTokenExt(themeExt, tokenExt), [themeExt, tokenExt]);

  // 全局注入 antd theme，各组件不再需要自己包 ConfigProvider（覆盖场景除外）
  const antdTheme = useMemo(
    () => createThemeConfig(themeExt, resolvedTokenExt, userTheme),
    [themeExt, resolvedTokenExt, userTheme],
  );

  return (
    <AntdExtGlobalContext.Provider value={{ themeExt, tokenExt }}>
      <StyleProvider>
        <ConfigProvider {...restConfigProviderProps} theme={antdTheme}>
          {children}
        </ConfigProvider>
      </StyleProvider>
    </AntdExtGlobalContext.Provider>
  );
}

ConfigProviderExt.useConfig = ConfigProvider.useConfig;
