import type { DatePickerProps } from 'antd';
import type { DatePickerSemanticType } from 'antd/es/date-picker';
import React from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import OutLineWrapper from '../OutLineWrapper';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

export interface OutlineProps {
  outline?: boolean;
  label?: string;
  isRequired?: boolean;
}

type PickerClassNamesObject = NonNullable<DatePickerSemanticType['classNames']>;
type PickerPopupClassName = PickerClassNamesObject['popup'];
type PickerStylesObject = NonNullable<DatePickerSemanticType['styles']>;
export type PickerClassNamesProp<Info = unknown> =
  | PickerClassNamesObject
  | ((info: Info) => PickerClassNamesObject | undefined)
  | undefined;
type PickerStylesProp<Info = unknown> =
  | PickerStylesObject
  | ((info: Info) => PickerStylesObject | undefined)
  | undefined;

type DatePickerWrapperOnlyProps = {
  theme?: Theme;
  className?: string;
};

type DatePickerShellOnlyProps = DatePickerWrapperOnlyProps & OutlineProps;

const mergeClassName = (...classNames: (string | undefined)[]) =>
  classNames.filter(Boolean).join(' ') || undefined;

function mergePopupRootClass(
  popup: PickerPopupClassName,
  popupRootClass: string | undefined,
): PickerPopupClassName {
  if (!popupRootClass) return popup;
  if (typeof popup === 'string') return mergeClassName(popup, popupRootClass);

  return {
    ...popup,
    root: mergeClassName(popup?.root, popupRootClass),
  };
}

export function mergePickerClassNames<Info>(
  classNames: PickerClassNamesProp<Info>,
  popupRootClass: string | undefined,
): PickerClassNamesProp<Info> {
  if (!popupRootClass) return classNames;

  if (typeof classNames === 'function') {
    return info => {
      const mergedClassNames = classNames(info);
      return {
        ...mergedClassNames,
        popup: mergePopupRootClass(mergedClassNames?.popup, popupRootClass),
      };
    };
  }

  return {
    ...classNames,
    popup: mergePopupRootClass(classNames?.popup, popupRootClass),
  };
}

function mergePickerStyles<Info>(
  styles: PickerStylesProp<Info>,
  rootStyle: React.CSSProperties | undefined,
): PickerStylesProp<Info> {
  if (!rootStyle) return styles;

  if (typeof styles === 'function') {
    return info => {
      const mergedStyles = styles(info);
      return {
        ...mergedStyles,
        root: {
          ...rootStyle,
          ...mergedStyles?.root,
        },
      };
    };
  }

  return {
    ...styles,
    root: {
      ...rootStyle,
      ...styles?.root,
    },
  };
}

function omitWrapperOnlyProps<Props extends DatePickerWrapperOnlyProps>(
  props: Props,
): Omit<Props, keyof DatePickerWrapperOnlyProps> {
  const nextProps: Partial<Props> = { ...props };
  delete nextProps.theme;
  delete nextProps.className;
  return nextProps as Omit<Props, keyof DatePickerWrapperOnlyProps>;
}

function omitShellOnlyProps<Props extends DatePickerShellOnlyProps>(
  props: Props,
): Omit<Props, keyof DatePickerShellOnlyProps> {
  const nextProps = omitWrapperOnlyProps(props) as Partial<Props>;
  delete nextProps.outline;
  delete nextProps.label;
  delete nextProps.isRequired;
  return nextProps as Omit<Props, keyof DatePickerShellOnlyProps>;
}

export const outlineInjectStyle = (prefixCls: string) => `
  padding: 0 13px;

  .${prefixCls}-picker {
    padding: 4px 0;
    width: 100%;
  }

  .${prefixCls}-picker-affix-wrapper {
    padding: 4px 0;
  }
`;

export const rangeOutlineInjectStyle = (prefixCls: string) => `
  padding: 0 13px;

  .${prefixCls}-picker {
    width: 100%;
    padding: 4px 0;
  }

  .${prefixCls}-picker-affix-wrapper {
    padding: 4px 0;
  }

  .${prefixCls}-picker-range {
    .${prefixCls}-picker-active-bar {
      margin-inline-start: 0;
    }

    .${prefixCls}-picker-clear {
      inset-inline-end: 0px;
    }
  }
`;

type PickerRenderProps = {
  style?: React.CSSProperties;
  className?: string;
  classNames?: PickerClassNamesProp;
  styles?: PickerStylesProp;
  disabled?: boolean | [boolean, boolean];
  variant?: DatePickerProps['variant'];
};

type DatePickerFieldProps<Props extends DatePickerShellOnlyProps> = Props & {
  outlineStyle?: typeof outlineInjectStyle;
  renderPicker: (
    pickerProps: Omit<Props, keyof DatePickerShellOnlyProps> & PickerRenderProps,
  ) => React.ReactElement;
};

export function DatePickerField<Props extends DatePickerShellOnlyProps>(
  props: DatePickerFieldProps<Props>,
) {
  const {
    outline,
    label,
    isRequired,
    theme,
    className,
    classNames,
    styles: semanticStyles,
    disabled,
    style,
    outlineStyle = outlineInjectStyle,
    renderPicker,
  } = props as DatePickerFieldProps<Props> & {
    disabled?: boolean | [boolean, boolean];
    style?: React.CSSProperties;
    classNames?: PickerClassNamesProp;
    styles?: PickerStylesProp;
  };
  const restProps = omitShellOnlyProps(props);
  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });
  const mergedClassNames = mergePickerClassNames(classNames, styles.popup);
  const outlineRootStyle: React.CSSProperties = {
    border: 0,
    outline: 'none',
    boxShadow: 'none',
    background: 'transparent',
  };
  const mergedOutlineStyles = mergePickerStyles(semanticStyles, outlineRootStyle);
  const pickerStyle = { width: '100%', ...style };

  if (outline) {
    return renderWithTheme(
      theme,
      themeConfig,
      <OutLineWrapper
        label={label}
        injectStyle={outlineStyle}
        disabled={disabled}
        isRequired={
          isRequired ??
          (restProps as { 'aria-required'?: string | boolean })['aria-required'] === 'true'
        }
        className={cx(styles.root, styles.outline, className)}
        theme={finTheme}
        tokenExt={tokenExt}
      >
        {renderPicker({
          ...restProps,
          style: pickerStyle,
          disabled,
          variant: 'borderless',
          classNames: mergedClassNames,
          styles: mergedOutlineStyles,
        })}
      </OutLineWrapper>,
    );
  }

  return renderWithTheme(
    theme,
    themeConfig,
    renderPicker({
      ...restProps,
      style: pickerStyle,
      className: cx(styles.root, className),
      disabled,
      classNames: mergedClassNames,
      styles: semanticStyles,
    }),
  );
}
