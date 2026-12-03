import type { GetProp, SelectProps, TooltipProps } from 'antd';
import { Select, Typography } from 'antd';
import type { BaseOptionType, DefaultOptionType } from 'antd/es/select';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import NotFoundContent from '../NotFoundContent';
import OutLineWrapper from '../OutLineWrapper';
import { mergeSemanticStyles, usePrefixCls } from '../utils';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

// ── SelectItem helpers ───────────────────────────────────────────────────────

export interface SelectItemWrapperProps {
  children?: React.ReactNode;
  disabled?: boolean;
  tooltip?: TooltipProps;
  multiple: boolean;
}

export function SelectItemWrapperWithComp(props: SelectItemWrapperProps): JSX.Element {
  const { children, multiple } = props;
  const { prefixCls, mtPrefixCls } = usePrefixCls();
  return multiple ? (
    <div className={`${prefixCls}-${mtPrefixCls}-select-item-wrapper`}>
      <span className={`${prefixCls}-${mtPrefixCls}-select-checkbox`}>
        <span className={`${prefixCls}-${mtPrefixCls}-select-checkbox-inner`} />
      </span>
      <div className={`${prefixCls}-${mtPrefixCls}-select-content`}>{children}</div>
    </div>
  ) : (
    <>{children}</>
  );
}

export function SelectItemContent(props: Omit<SelectItemWrapperProps, 'multiple'>) {
  const { disabled, children, tooltip } = props;
  return (
    <Typography.Paragraph
      disabled={disabled}
      style={{ marginBottom: 0 }}
      ellipsis={{ rows: 1, expandable: false, tooltip: { children, ...tooltip } }}
    >
      {children}
    </Typography.Paragraph>
  );
}

export function SelectItemWrapper(props: SelectItemWrapperProps): JSX.Element {
  const { children, disabled, tooltip, multiple } = props;
  if (multiple) {
    return (
      <SelectItemWrapperWithComp multiple={multiple}>
        <SelectItemContent disabled={disabled} tooltip={tooltip}>
          {children}
        </SelectItemContent>
      </SelectItemWrapperWithComp>
    );
  }
  return (
    <SelectItemContent disabled={disabled} tooltip={tooltip}>
      {children}
    </SelectItemContent>
  );
}

// ── Tooltip style hook ───────────────────────────────────────────────────────

export function useSelectTooltipStyle(data: { theme?: Theme; tooltip?: TooltipProps }) {
  const { theme, tooltip } = data;
  const { tokenExt } = useTokenExt(theme);
  return useMemo(() => {
    const tooltipStyles: TooltipStyles = {
      root: { maxWidth: 280 },
      container: { color: tokenExt.colorBlackL1 },
    };

    if (!theme) return tooltip;

    return {
      color: tokenExt.colorWhite,
      ...tooltip,
      styles: mergeSemanticStyles(tooltipStyles, tooltip?.styles),
    };
  }, [theme, tooltip, tokenExt]);
}

// ── Core SelectExt ───────────────────────────────────────────────────────────

const REL_LABEL_KEY = '__mt_relLabel__' as const;

export type DefaultOptionExtType = Partial<DefaultOptionType> & {
  [REL_LABEL_KEY]?: React.ReactNode;
};

interface SelectBaseProps<
  ValueType = unknown,
  OptionType extends BaseOptionType = DefaultOptionExtType,
> extends SelectProps<ValueType, OptionType> {
  tooltip?: TooltipProps;
  multipleCheckbox?: boolean;
}

export interface OutlineProps {
  outline?: boolean;
  label?: string;
  isRequired?: boolean;
}

export interface SelectExtProps extends SelectBaseProps, OutlineProps {
  theme?: Theme;
}

type SelectClassNames = NonNullable<GetProp<typeof Select, 'classNames', 'Return'>>;
type SelectClassNamesProp = GetProp<typeof Select, 'classNames'>;
type SelectStylesType = NonNullable<GetProp<typeof Select, 'styles', 'Return'>>;
type TooltipStyles = NonNullable<GetProp<TooltipProps, 'styles', 'Return'>>;

const outlineInjectStyle = (prefixCls: string) => `
  .${prefixCls}-select-borderless {
    .${prefixCls}-select-selector {
      border: 0px !important;
      height: 30px !important;
      padding: 0;
      .${prefixCls}-select-selection-search {
        inset-inline-start: 0;
        margin-inline-start: 0;
      }
      .${prefixCls}-select-selection-placeholder {
        inset-inline-start: 0;
      }
    }
    &.${prefixCls}-select-single, &.${prefixCls}-select-multiple, &.${prefixCls}-select-tags {
      height: 30px;
    }
  }
  .${prefixCls}-select {
    width: 100%;
  }
`;

export default function SelectExt(props: SelectExtProps) {
  const {
    options,
    children,
    tooltip,
    style,
    styles: userStyles,
    listHeight,
    fieldNames,
    multipleCheckbox,
    className,
    classNames,
    theme,
    outline,
    label,
    isRequired,
    showSearch,
    onOpenChange: userOnOpenChange,
    popupMatchSelectWidth,
    placement,
    ...restProps
  } = props;

  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const { styles, cx } = useStyles();

  const tooltipStyle = useSelectTooltipStyle({ theme: finTheme, tooltip });

  const useOptionCheckbox =
    (props.mode === 'multiple' || props.mode === 'tags') && !!multipleCheckbox;

  const formattedOptions = useMemo(() => {
    if (options && options.length > 0) {
      const mapLabelName = fieldNames?.label || 'label';
      return options.map(item => ({
        ...item,
        [mapLabelName]: React.isValidElement(item[mapLabelName]) ? (
          <SelectItemWrapperWithComp multiple={useOptionCheckbox}>
            {item[mapLabelName]}
          </SelectItemWrapperWithComp>
        ) : (
          <SelectItemWrapper
            tooltip={tooltipStyle}
            disabled={item.disabled}
            multiple={useOptionCheckbox}
          >
            {item[mapLabelName]}
          </SelectItemWrapper>
        ),
        [REL_LABEL_KEY]: item[mapLabelName],
      }));
    }
    return undefined;
  }, [options, fieldNames, tooltipStyle, useOptionCheckbox]);

  const filterOption = useCallback((inputValue: string, option?: DefaultOptionExtType) => {
    if (!option) return false;
    if (Object.prototype.toString.call(option[REL_LABEL_KEY]) === '[object String]') {
      return (option[REL_LABEL_KEY] as string).toLowerCase().includes(inputValue.toLowerCase());
    }
    if (Object.prototype.toString.call(option[REL_LABEL_KEY]) === '[object Number]') {
      return `${option[REL_LABEL_KEY] as number}`.includes(inputValue);
    }
    return false;
  }, []);

  const formattedListHeight = listHeight ?? 220;
  const mergedShowSearch = useMemo<SelectExtProps['showSearch']>(() => {
    const defaultSearchConfig = {
      optionFilterProp: REL_LABEL_KEY,
      filterOption,
    };

    if (typeof showSearch === 'object') {
      return {
        ...defaultSearchConfig,
        ...showSearch,
      };
    }

    return showSearch ? { ...defaultSearchConfig } : showSearch;
  }, [filterOption, showSearch]);

  const mergeSelectClassNames = (current?: SelectClassNames): SelectClassNames => ({
    ...current,
    popup: {
      ...current?.popup,
      root: cx(styles.popup, current?.popup?.root),
    },
  });
  const mergedClassNames: SelectClassNamesProp =
    typeof classNames === 'function'
      ? info => mergeSelectClassNames(classNames(info))
      : mergeSelectClassNames(classNames);

  const defaultSelectStyles: SelectStylesType = { root: { outline: 'none' } };
  const refSelectOutLine = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>();
  const onOpenChange = useCallback(
    (open: boolean) => {
      if (open) setWidth(refSelectOutLine.current?.offsetWidth ?? 0);
      userOnOpenChange?.(open);
    },
    [userOnOpenChange],
  );

  if (outline) {
    return renderWithTheme(
      theme,
      themeConfig,
      <OutLineWrapper
        label={label}
        injectStyle={outlineInjectStyle}
        ref={refSelectOutLine}
        disabled={restProps.disabled}
        isRequired={isRequired ?? restProps['aria-required'] === 'true'}
        className={className}
        theme={finTheme}
        tokenExt={tokenExt}
      >
        <Select
          allowClear
          options={formattedOptions}
          notFoundContent={<NotFoundContent />}
          optionLabelProp={REL_LABEL_KEY}
          showSearch={mergedShowSearch}
          style={{ minWidth: 130, ...style }}
          listHeight={formattedListHeight}
          fieldNames={fieldNames}
          {...restProps}
          variant="borderless"
          styles={mergeSemanticStyles(defaultSelectStyles, userStyles)}
          onOpenChange={onOpenChange}
          popupMatchSelectWidth={popupMatchSelectWidth ?? width}
          placement={placement ?? 'bottomRight'}
          classNames={mergedClassNames}
          menuItemSelectedIcon={useOptionCheckbox ? null : props.menuItemSelectedIcon}
        >
          {children}
        </Select>
      </OutLineWrapper>,
    );
  }

  return renderWithTheme(
    theme,
    themeConfig,
    <Select
      allowClear
      options={formattedOptions}
      notFoundContent={<NotFoundContent />}
      classNames={mergedClassNames}
      styles={userStyles}
      optionLabelProp={REL_LABEL_KEY}
      showSearch={mergedShowSearch}
      style={{ minWidth: 130, ...style }}
      listHeight={formattedListHeight}
      fieldNames={fieldNames}
      {...restProps}
      className={className}
      onOpenChange={userOnOpenChange}
      popupMatchSelectWidth={popupMatchSelectWidth}
      placement={placement}
      menuItemSelectedIcon={useOptionCheckbox ? null : props.menuItemSelectedIcon}
    >
      {children}
    </Select>,
  );
}
