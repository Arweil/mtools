import type { ButtonProps } from 'antd';
import { Button, ConfigProvider } from 'antd';
import React, { useCallback, useState } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import useDebounceFn from '../utils/useDebounceFn';
import useMapTheme from '../utils/useMapTheme';
import useStyles from './useStyles';

export interface ButtonExtProps extends ButtonProps {
  isAsyncClick?: boolean;
  debounce?: boolean | number;
  theme?: Theme;
}

export default function ButtonExt(props: ButtonExtProps) {
  const { isAsyncClick, onClick, children, debounce, className, theme, ...restProps } = props;
  const [loading, setLoading] = useState(false);

  const onClickExt = useCallback(
    async event => {
      if (!onClick) {
        return;
      }
      if (isAsyncClick) {
        try {
          setLoading(true);
          await onClick(event);
        } catch (ex) {
          console.warn(ex);
        } finally {
          setLoading(false);
        }
      } else {
        onClick(event);
      }
    },
    [isAsyncClick, onClick],
  );

  const delay = typeof debounce === 'boolean' ? 300 : debounce ?? 0;
  const callback = useDebounceFn(onClickExt, delay);

  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig} autoInsertSpaceInButton={finTheme !== 'hermes'}>
      <Button loading={loading} onClick={callback} className={cx(styles.root, className)} {...restProps}>
        {children}
      </Button>
    </ConfigProvider>
  );
}
