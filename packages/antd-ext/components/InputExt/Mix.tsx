import { ConfigProvider, Input } from 'antd';
import type { PasswordProps, SearchProps, TextAreaProps } from 'antd/es/input';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import type { InputExtProps } from './InputExt';
import { InputExt } from './InputExt';
import type { InputOutLineExtProps } from './InputOutLineExt';
import InputOutLineExt from './InputOutLineExt';
import useStyles from './useStyles';

export interface InputExtMixinProps extends Omit<InputExtProps, 'children'> {
  theme?: Theme;
}

export interface InputExtHOCProps {
  children: (classes: string) => JSX.Element;
}

function InputExtHOC(
  props: (
    | Omit<InputExtMixinProps, 'children'>
    | Omit<SearchExtMixinProps, 'children'>
    | Omit<TextAreaExtMixinProps, 'children'>
  ) &
    InputExtHOCProps,
) {
  const { className, theme, children } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>{children(cx(styles.root, className))}</ConfigProvider>
  );
}

export function MixinInputExt(props: InputExtMixinProps) {
  return (
    <InputExtHOC {...props}>{classes => <InputExt {...props} className={classes} />}</InputExtHOC>
  );
}

export interface SearchExtMixinProps extends Omit<SearchProps, 'children'> {
  theme?: Theme;
}

MixinInputExt.Search = (props: SearchExtMixinProps) => {
  return (
    <InputExtHOC {...props}>
      {classes => <Input.Search {...props} className={classes} />}
    </InputExtHOC>
  );
};

export interface TextAreaExtMixinProps extends Omit<TextAreaProps, 'children'> {
  theme?: Theme;
}

MixinInputExt.TextArea = (props: TextAreaExtMixinProps) => {
  return (
    <InputExtHOC {...props}>
      {classes => <Input.TextArea {...props} className={classes} />}
    </InputExtHOC>
  );
};

export interface PasswordExtMixinProps extends Omit<PasswordProps, 'children'> {
  theme?: Theme;
}

MixinInputExt.Password = (props: PasswordExtMixinProps) => {
  return (
    <InputExtHOC {...props}>
      {classes => <Input.Password {...props} className={classes} />}
    </InputExtHOC>
  );
};

export interface InputOutLineExtMixinProps extends Omit<InputOutLineExtProps, 'children'> {
  theme?: Theme;
}

export function MixinInputOutLineExt(props: InputOutLineExtMixinProps) {
  const { className, theme, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      <InputOutLineExt className={cx(styles.outline, className)} {...restProps} />
    </ConfigProvider>
  );
}
