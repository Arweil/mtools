import React from 'react';
import { ConfigProvider } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

export interface {{{compName}}}Props {
  theme?: Theme;
  className?: string;
  children?: React.ReactNode;
}

export default function {{{compName}}}(props: {{{compName}}}Props) {
  const { theme, className, children, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      <div className={cx(styles.root, className)} {...restProps}>
        {children}
      </div>
    </ConfigProvider>
  );
}
