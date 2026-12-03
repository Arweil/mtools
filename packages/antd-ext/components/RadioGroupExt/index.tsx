import type { RadioGroupProps } from 'antd';
import { Radio } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

export interface RadioGroupExtProps extends RadioGroupProps {
  theme?: Theme;
}

export default function RadioGroupExt(props: RadioGroupExtProps) {
  const { className, theme: themeProp, optionType, ...restProps } = props;
  const { themeConfig, tokenExt, theme } = useTokenExt(themeProp);
  const { styles, cx } = useStyles({ tokenExt });
  const isButtonGroup = optionType === 'button';

  const radioGroup = (
    <Radio.Group
      {...restProps}
      optionType={optionType}
      className={cx(isButtonGroup && theme && styles.button, className)}
    />
  );

  return renderWithTheme(themeProp, themeConfig, radioGroup);
}
