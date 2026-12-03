import type { InputProps, InputRef } from 'antd';
import { Input } from 'antd';
import type { PasswordProps, SearchProps, TextAreaProps } from 'antd/es/input';
import React, { forwardRef } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import OutLineWrapper from '../OutLineWrapper';
import type { ThemeColor } from '../theme/type';
import { mergeSemanticStyles } from '../utils';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

export interface OutlineProps {
  /** true 时启用外框模式 */
  outline?: boolean;
  /** 外框模式下左侧标签，不传则只显示外框 */
  label?: string;
  isRequired?: boolean;
}

type InputOutlineShellProps = OutlineProps & {
  className?: string;
  disabled?: boolean;
  isAriaRequired?: boolean;
  children: React.ReactNode;
  theme?: Theme;
  tokenExt?: Partial<ThemeColor>;
};

type OutlineCompatibleProps = OutlineProps & {
  theme?: Theme;
  className?: string;
  disabled?: boolean;
  'aria-required'?: React.AriaAttributes['aria-required'];
};

export interface InputExtProps extends InputProps, OutlineProps {
  theme?: Theme;
}

const outlineInjectStyle = (prefixCls: string) => `
  padding: 0;
  min-height: 30px;

  .${prefixCls}-input-affix-wrapper {
    align-items: center;
  }

  .${prefixCls}-input-clear-icon {
    display: flex;
    align-items: center;
  }

  .${prefixCls}-input-show-count-suffix {
    color: rgba(0, 0, 0, 0.25);
  }
`;

const outlineRootStyle: React.CSSProperties = {
  height: 30,
  padding: '0 13px',
  border: 0,
  outline: 'none',
  boxShadow: 'none',
  background: 'transparent',
};

const outlineInputStyle: React.CSSProperties = {
  height: 30,
  padding: 0,
  lineHeight: '30px',
  border: 0,
  outline: 'none',
  boxShadow: 'none',
  background: 'transparent',
};

const outlineTextAreaRootStyle: React.CSSProperties = {
  padding: 0,
  border: 0,
  outline: 'none',
  boxShadow: 'none',
  background: 'transparent',
};

const outlineTextAreaStyle: React.CSSProperties = {
  padding: '4px 13px',
  border: 0,
  outline: 'none',
  boxShadow: 'none',
  background: 'transparent',
};

function outlineDefaultStyles(fieldSlot: 'input' | 'textarea' = 'input') {
  return fieldSlot === 'textarea'
    ? { root: outlineTextAreaRootStyle, textarea: outlineTextAreaStyle }
    : { root: outlineRootStyle, input: outlineInputStyle };
}

function InputOutlineShell(props: InputOutlineShellProps) {
  const { label, isRequired, className, disabled, isAriaRequired, children, theme, tokenExt } =
    props;
  const { styles, cx } = useStyles({ theme, tokenExt });

  return (
    <OutLineWrapper
      label={label}
      injectStyle={outlineInjectStyle}
      disabled={disabled}
      isRequired={isRequired ?? isAriaRequired}
      className={cx(styles.outline, className)}
      theme={theme}
      tokenExt={tokenExt}
    >
      {children}
    </OutLineWrapper>
  );
}

function omitExtProps<Props extends OutlineCompatibleProps>(props: Props) {
  const inputProps = { ...props };
  delete inputProps.outline;
  delete inputProps.label;
  delete inputProps.isRequired;
  delete inputProps.theme;
  return inputProps;
}

function getOutlineShellProps(
  props: OutlineCompatibleProps,
  theme: Theme | undefined,
  tokenExt: Partial<ThemeColor>,
) {
  return {
    label: props.label,
    disabled: props.disabled,
    isRequired: props.isRequired,
    isAriaRequired: props['aria-required'] === true || props['aria-required'] === 'true',
    className: props.className,
    theme,
    tokenExt,
  };
}

const InputExt = forwardRef<InputRef, InputExtProps>(function InputExt(props, ref) {
  const { outline, theme } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const inputProps = omitExtProps(props);

  if (outline) {
    return renderWithTheme(
      theme,
      themeConfig,
      <InputOutlineShell {...getOutlineShellProps(props, finTheme, tokenExt)}>
        <Input
          ref={ref}
          autoComplete="off"
          {...inputProps}
          variant="borderless"
          styles={mergeSemanticStyles(outlineDefaultStyles('input'), inputProps.styles)}
        />
      </InputOutlineShell>,
    );
  }

  return renderWithTheme(
    theme,
    themeConfig,
    <Input ref={ref} autoComplete="off" {...inputProps} />,
  );
});

export interface SearchExtProps extends SearchProps, OutlineProps {
  theme?: Theme;
}

function SearchExt(props: SearchExtProps) {
  const { outline, theme } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const inputProps = omitExtProps(props);

  if (outline) {
    return renderWithTheme(
      theme,
      themeConfig,
      <InputOutlineShell {...getOutlineShellProps(props, finTheme, tokenExt)}>
        <Input.Search
          {...inputProps}
          variant="borderless"
          styles={mergeSemanticStyles(outlineDefaultStyles('input'), inputProps.styles)}
        />
      </InputOutlineShell>,
    );
  }

  return renderWithTheme(theme, themeConfig, <Input.Search {...inputProps} />);
}

export interface TextAreaExtProps extends TextAreaProps, OutlineProps {
  theme?: Theme;
}

function TextAreaExt(props: TextAreaExtProps) {
  const { outline, theme } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const inputProps = omitExtProps(props);

  if (outline) {
    return renderWithTheme(
      theme,
      themeConfig,
      <InputOutlineShell {...getOutlineShellProps(props, finTheme, tokenExt)}>
        <Input.TextArea
          {...inputProps}
          variant="borderless"
          styles={mergeSemanticStyles(outlineDefaultStyles('textarea'), inputProps.styles)}
        />
      </InputOutlineShell>,
    );
  }

  return renderWithTheme(theme, themeConfig, <Input.TextArea {...inputProps} />);
}

export interface PasswordExtProps extends PasswordProps, OutlineProps {
  theme?: Theme;
}

function PasswordExt(props: PasswordExtProps) {
  const { outline, theme } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const inputProps = omitExtProps(props);

  if (outline) {
    return renderWithTheme(
      theme,
      themeConfig,
      <InputOutlineShell {...getOutlineShellProps(props, finTheme, tokenExt)}>
        <Input.Password
          {...inputProps}
          variant="borderless"
          styles={mergeSemanticStyles(outlineDefaultStyles('input'), inputProps.styles)}
        />
      </InputOutlineShell>,
    );
  }

  return renderWithTheme(theme, themeConfig, <Input.Password {...inputProps} />);
}

export default Object.assign(InputExt, {
  Search: SearchExt,
  TextArea: TextAreaExt,
  Password: PasswordExt,
});
