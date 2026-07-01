import type { SelectProps, TooltipProps } from 'antd';
import { ConfigProvider, Select, Typography } from 'antd';
import type { BaseOptionType, DefaultOptionType } from 'antd/es/select';
import classNames from 'classnames';
import React, { useCallback, useRef, useState, useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import NotFoundContent from '../NotFoundContent';
import OutLineWrapper from '../OutLineWrapper';
import { css } from '../utils/emotion';
import useMapTheme from '../utils/useMapTheme';
import useTokenExt from '../utils/useTokenExt';
import { useMapTheme as useMapThemeUtil, usePrefixCls } from '../utils';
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
      <span className={classNames(`${prefixCls}-${mtPrefixCls}-select-checkbox`)}>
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
        <SelectItemContent disabled={disabled} tooltip={tooltip}>{children}</SelectItemContent>
      </SelectItemWrapperWithComp>
    );
  }
  return <SelectItemContent disabled={disabled} tooltip={tooltip}>{children}</SelectItemContent>;
}

// ── Tooltip style hook ───────────────────────────────────────────────────────

export function useSelectTooltipStyle(data: { theme?: Theme; tooltip?: TooltipProps }) {
  const { theme, tooltip } = data;
  const tokenExt = useTokenExt(theme);
  return useMemo(
    () =>
      ({
        hermes: {
          color: tokenExt.colorWhite,
          overlayStyle: { maxWidth: 280 },
          overlayInnerStyle: { color: tokenExt.colorBlackL1 },
          ...tooltip,
        },
        zeus: {
          color: tokenExt.colorWhite,
          overlayStyle: { maxWidth: 280 },
          overlayInnerStyle: { color: tokenExt.colorBlackL1 },
          ...tooltip,
        },
        default: {},
      }[theme]),
    [theme, tooltip, tokenExt],
  );
}

// ── Core SelectExt ───────────────────────────────────────────────────────────

const REL_LABEL_KEY = '__mt_relLabel__' as const;

export type DefaultOptionExtType = Partial<DefaultOptionType> & {
  [REL_LABEL_KEY]?: React.ReactNode;
};

export interface SelectExtProps<
  ValueType = any,
  OptionType extends BaseOptionType = DefaultOptionExtType,
> extends SelectProps<ValueType, OptionType> {
  dataMap?: Record<string | number, React.ReactNode>;
  tooltip?: TooltipProps;
  multipleCheckbox?: boolean;
}

export interface OutlineProps {
  outline?: boolean;
  label?: string;
  isRequired?: boolean;
}

export interface SelectExtMixinProps extends SelectExtProps, OutlineProps {
  theme?: Theme;
}

const outlineInjectStyle = (prefixCls: string) => css`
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
    &.${prefixCls}-select-single {
      height: 30px;
    }
  }
  .${prefixCls}-select {
    width: 100%;
  }
`;

export default function SelectExt<ValueType = any>(props: SelectExtMixinProps) {
  const {
    dataMap,
    options,
    children,
    popupClassName,
    tooltip,
    style,
    listHeight,
    fieldNames,
    multipleCheckbox,
    className,
    theme,
    outline,
    label,
    isRequired,
    ...restProps
  } = props;

  const { prefixCls, mtPrefixCls } = usePrefixCls();
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  const tooltipStyle = useSelectTooltipStyle({ theme: finTheme, tooltip });

  const useOptionCheckbox = useMemo(
    () => (props.mode === 'multiple' || props.mode === 'tags') && multipleCheckbox,
    [props.mode, multipleCheckbox],
  );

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
          <SelectItemWrapper tooltip={tooltipStyle} disabled={item.disabled} multiple={useOptionCheckbox}>
            {item[mapLabelName]}
          </SelectItemWrapper>
        ),
        [REL_LABEL_KEY]: item[mapLabelName],
      }));
    }
    if (dataMap) {
      const keys = Object.keys(dataMap);
      if (keys.length > 0) {
        return keys.map(item => ({
          value: item,
          label: React.isValidElement(dataMap[item]) ? (
            <SelectItemWrapperWithComp multiple={useOptionCheckbox}>{dataMap[item]}</SelectItemWrapperWithComp>
          ) : (
            <SelectItemWrapper tooltip={tooltipStyle} multiple={useOptionCheckbox}>{dataMap[item]}</SelectItemWrapper>
          ),
          [REL_LABEL_KEY]: dataMap[item],
        }));
      }
    }
    return undefined;
  }, [options, dataMap, fieldNames, tooltipStyle, useOptionCheckbox]);

  const filterOption = useCallback((inputValue: string, option: DefaultOptionExtType) => {
    if (Object.prototype.toString.call(option[REL_LABEL_KEY]) === '[object String]') {
      return (option[REL_LABEL_KEY] as string).toLowerCase().includes(inputValue.toLowerCase());
    }
    if (Object.prototype.toString.call(option[REL_LABEL_KEY]) === '[object Number]') {
      return `${option[REL_LABEL_KEY] as number}`.includes(inputValue);
    }
    return false;
  }, []);

  const formattedListHeight = useMemo(() => (listHeight !== undefined ? listHeight : 220), [listHeight]);

  if (outline) {
    const refSelectOutLine = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState<number>(refSelectOutLine.current?.offsetWidth);
    const onDropdownVisibleChange = useCallback((open: boolean) => {
      if (open) setWidth(refSelectOutLine?.current?.offsetWidth || 0);
    }, []);

    return (
      <ConfigProvider theme={themeConfig}>
        <OutLineWrapper
          label={label}
          injectStyle={outlineInjectStyle}
          ref={refSelectOutLine}
          disabled={restProps.disabled}
          isRequired={isRequired ?? restProps['aria-required'] === 'true'}
          className={className}
        >
          <Select<ValueType, DefaultOptionExtType>
            allowClear
            options={formattedOptions}
            notFoundContent={<NotFoundContent />}
            optionLabelProp={REL_LABEL_KEY}
            optionFilterProp={REL_LABEL_KEY}
            filterOption={filterOption}
            style={{ minWidth: 130, ...style }}
            listHeight={formattedListHeight}
            fieldNames={fieldNames}
            {...restProps}
            variant="borderless"
            onDropdownVisibleChange={onDropdownVisibleChange}
            popupMatchSelectWidth={width}
            placement="bottomRight"
            popupClassName={cx(styles.popup, popupClassName)}
            menuItemSelectedIcon={useOptionCheckbox ? null : props.menuItemSelectedIcon}
          >
            {children}
          </Select>
        </OutLineWrapper>
      </ConfigProvider>
    );
  }

  return (
    <ConfigProvider theme={themeConfig}>
      <Select<ValueType, DefaultOptionExtType>
        allowClear
        options={formattedOptions}
        notFoundContent={<NotFoundContent />}
        popupClassName={cx(styles.popup, popupClassName)}
        optionLabelProp={REL_LABEL_KEY}
        optionFilterProp={REL_LABEL_KEY}
        filterOption={filterOption}
        style={{ minWidth: 130, ...style }}
        listHeight={formattedListHeight}
        fieldNames={fieldNames}
        {...restProps}
        className={className}
        menuItemSelectedIcon={useOptionCheckbox ? null : props.menuItemSelectedIcon}
      >
        {children}
      </Select>
    </ConfigProvider>
  );
}
