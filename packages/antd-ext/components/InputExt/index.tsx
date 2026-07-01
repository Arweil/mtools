import { ConfigProvider, Input } from 'antd';
import type { InputProps } from 'antd';
import type { PasswordProps, SearchProps, TextAreaProps } from 'antd/es/input';
import React from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import OutLineWrapper from '../OutLineWrapper';
import { css } from '../utils/emotion';
import useMapTheme from '../utils/useMapTheme';
import useStyles from './useStyles';

export type InputExtProps = InputProps;

export interface OutlineProps {
  /** true 时启用外框模式 */
  outline?: boolean;
  /** 外框模式下左侧标签，不传则只显示外框 */
  label?: string;
  isRequired?: boolean;
}

export interface InputExtMixinProps extends Omit<InputExtProps, 'children'>, OutlineProps {
  theme?: Theme;
}

const outlineInjectStyle = (prefixCls: string) => css`
  padding: 0 13px;

  .${prefixCls}-input {
    padding: 4px 0;
    width: 100%;
  }
  .${prefixCls}-input-affix-wrapper {
    padding: 4px 0;

    &:focus-within {
      box-shadow: none;
    }
  }
  .${prefixCls}-input-show-count-suffix {
    color: rgba(0, 0, 0, 0.25);
  }
`;

interface InputExtHOCProps {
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

export default function InputExt(props: InputExtMixinProps) {
  const { outline, label, isRequired, theme, className, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  if (outline) {
    return (
      <ConfigProvider theme={themeConfig}>
        <OutLineWrapper
          label={label}
          injectStyle={outlineInjectStyle}
          disabled={restProps.disabled}
          isRequired={isRequired ?? restProps['aria-required'] === 'true'}
          className={cx(styles.outline, className)}
        >
          <Input autoComplete="off" {...restProps} variant="borderless" />
        </OutLineWrapper>
      </ConfigProvider>
    );
  }

  return (
    <InputExtHOC {...props}>
      {classes => <Input autoComplete="off" {...restProps} className={cx(classes, className)} />}
    </InputExtHOC>
  );
}

export interface SearchExtMixinProps extends Omit<SearchProps, 'children'>, OutlineProps {
  theme?: Theme;
}

InputExt.Search = (props: SearchExtMixinProps) => {
  return (
    <InputExtHOC {...props}>
      {classes => <Input.Search {...props} className={classes} />}
    </InputExtHOC>
  );
};

export interface TextAreaExtMixinProps extends Omit<TextAreaProps, 'children'>, OutlineProps {
  theme?: Theme;
}

InputExt.TextArea = (props: TextAreaExtMixinProps) => {
  return (
    <InputExtHOC {...props}>
      {classes => <Input.TextArea {...props} className={classes} />}
    </InputExtHOC>
  );
};

export interface PasswordExtMixinProps extends Omit<PasswordProps, 'children'>, OutlineProps {
  theme?: Theme;
}

InputExt.Password = (props: PasswordExtMixinProps) => {
  return (
    <InputExtHOC {...props}>
      {classes => <Input.Password {...props} className={classes} />}
    </InputExtHOC>
  );
};
