import type { ThemeConfig } from 'antd';
import { ConfigProvider } from 'antd';
import React from 'react';
import type { Theme } from '../ConfigProviderExt/context';

export default function renderWithTheme(
  theme: Theme | undefined,
  themeConfig: ThemeConfig,
  children: React.ReactElement,
) {
  if (theme === undefined) return children;
  return <ConfigProvider theme={themeConfig}>{children}</ConfigProvider>;
}
