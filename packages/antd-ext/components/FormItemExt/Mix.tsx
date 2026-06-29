import { ConfigProvider, Form } from 'antd';
import { useContext } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { AntdExtGlobalContext } from '../ConfigProviderExt/context';
import { useMapTheme } from '../utils';
import type { FormItemExtProps } from './FormItemExt';
import FormItemExt from './FormItemExt';
import useStyles from './useStyles';

export interface FormItemExtMixinProps extends FormItemExtProps {
  theme?: Theme;
}

export default function Mixin(props: FormItemExtMixinProps) {
  const { className, theme, ...restProps } = props;
  const { themeExt } = useContext(AntdExtGlobalContext);
  const finTheme = theme ?? themeExt;
  if (finTheme === 'default') {
    return <Form.Item className={className} {...restProps} />;
  }
  return <CustomMixin {...{ ...props, theme: finTheme }} />;
}

function CustomMixin(props: FormItemExtMixinProps) {
  const { className, theme, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      <FormItemExt className={cx(styles.root, className)} {...restProps} />
    </ConfigProvider>
  );
}
