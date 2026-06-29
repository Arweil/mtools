import type { RadioGroupProps } from 'antd';
import { ConfigProvider, Radio } from 'antd';
import { useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import useStyles from './useStyles';

export interface RadioGroupExtMixinProps extends RadioGroupProps {
  theme?: Theme;
}

export default function Mixin(props: RadioGroupExtMixinProps) {
  const { className, theme, ...restProps } = props;
  const { themeConfig, tokenExt, theme: customTheme } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: customTheme, tokenExt });

  const p: RadioGroupProps = useMemo(
    () =>
      ({
        hermes: {
          optionType: 'button',
          buttonStyle: 'solid',
        } as RadioGroupProps,
        zeus: {
          optionType: 'button',
          buttonStyle: 'solid',
        } as RadioGroupProps,
      }[customTheme]),
    [customTheme],
  );

  return (
    <ConfigProvider theme={themeConfig}>
      <Radio.Group className={cx(styles.root, className)} {...restProps} {...p} />
    </ConfigProvider>
  );
}
