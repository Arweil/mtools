import { ConfigProvider } from 'antd';
import type { ConfigProviderProps } from 'antd/es/config-provider';
import { StyleProvider } from 'antd-style';
import React, { useMemo } from 'react';
import * as hermesDefaultColor from '../theme/hermes';
import type { ThemeColor } from '../theme/type';
import * as zeusDefaultColor from '../theme/zeus';
import type { Theme } from './context';
import { AntdExtGlobalContext } from './context';

export interface ConfigProviderExtProps extends ConfigProviderProps {
  children?: React.ReactNode;
  themeExt?: Theme;
  tokenExt?: Partial<ThemeColor>;
}

export default function ConfigProviderExt(props: ConfigProviderExtProps) {
  const { children, themeExt = 'hermes', tokenExt, ...restConfigProviderProps } = props;

  const mergedTokenExt = useMemo(() => {
    return {
      hermes: { ...hermesDefaultColor, ...(tokenExt || {}) } as ThemeColor,
      zeus: { ...zeusDefaultColor, ...(tokenExt || {}) } as ThemeColor,
      default: (tokenExt || {}) as ThemeColor,
    }[themeExt];
  }, [themeExt, tokenExt]);

  return (
    <AntdExtGlobalContext.Provider value={{ themeExt, mergedTokenExt }}>
      <StyleProvider>
        <ConfigProvider {...restConfigProviderProps}>
          {children}
        </ConfigProvider>
      </StyleProvider>
    </AntdExtGlobalContext.Provider>
  );
}

ConfigProviderExt.useConfig = ConfigProvider.useConfig;
