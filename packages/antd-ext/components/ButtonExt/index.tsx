import type { ButtonProps } from 'antd';
import { Button } from 'antd';
import React, { useCallback, useState } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import renderWithTheme from '../utils/renderWithTheme';
import useDebounceFn from '../utils/useDebounceFn';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

export interface ButtonExtProps extends Omit<ButtonProps, 'iconPosition'> {
  isAsyncClick?: boolean;
  debounce?: boolean | number;
  theme?: Theme;
}

export default function ButtonExt(props: ButtonExtProps) {
  const {
    isAsyncClick,
    onClick,
    children,
    debounce,
    className,
    theme,
    loading: userLoading,
    ...restProps
  } = props;
  const [asyncLoading, setAsyncLoading] = useState(false);

  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  const onClickExt = useCallback(
    async (event: React.MouseEvent<HTMLElement>) => {
      if (!onClick) return;

      if (!isAsyncClick) {
        onClick(event);
        return;
      }

      try {
        setAsyncLoading(true);
        await onClick(event);
      } catch (ex) {
        console.warn(ex);
      } finally {
        setAsyncLoading(false);
      }
    },
    [isAsyncClick, onClick],
  );

  const delay = typeof debounce === 'boolean' ? 300 : debounce ?? 0;
  const debouncedFn = useDebounceFn(onClickExt, delay);
  // delay=0 时直接调用，避免 setTimeout(fn, 0) 引入不必要的异步 tick
  const callback = delay > 0 ? debouncedFn : onClickExt;

  // isAsyncClick 模式下内部状态控制 loading，否则透传用户的 loading prop
  const resolvedLoading = isAsyncClick ? asyncLoading : userLoading;

  const button = (
    <Button
      loading={resolvedLoading}
      onClick={callback}
      className={cx(styles.root, className)}
      autoInsertSpace={finTheme !== 'hermes'}
      {...restProps}
    >
      {children}
    </Button>
  );

  return renderWithTheme(theme, themeConfig, button);
}
