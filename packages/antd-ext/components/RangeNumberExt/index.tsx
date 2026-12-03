import type { InputNumberProps } from 'antd';
import { InputNumber, Space } from 'antd';
import { cx } from 'antd-style';
import { FormItemInputContext } from 'antd/es/form/context';
import { useContext, useEffect, useState } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { SwapRightOutlined } from '../icon';
import OutLineWrapper from '../OutLineWrapper';
import { usePrefixCls } from '../utils';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import { getRangeNumberStyle } from './style';
import useStyles from './useStyles';

// ── Types ────────────────────────────────────────────────────────────────────

export type RangeNumberVal = [number | null, number | null];
export type RangeNumberVariant = Extract<InputNumberProps['variant'], 'outlined' | 'borderless'>;
export type RangeNumberInputProps = Omit<
  InputNumberProps<number>,
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'onBlur'
  | 'disabled'
  | 'placeholder'
  | 'variant'
  | 'styles'
>;

interface RangeNumberCoreProps {
  value?: RangeNumberVal;
  onChange?: (val: RangeNumberVal) => void;
  placeholder?: [string, string];
  disabled?: boolean;
  variant?: RangeNumberVariant;
  className?: string;
  beforeInputNumberProps?: RangeNumberInputProps;
  afterInputNumberProps?: RangeNumberInputProps;
}

export interface OutlineProps {
  outline?: boolean;
  label?: string;
  isRequired?: boolean;
}

export interface RangeNumberExtProps extends RangeNumberCoreProps, OutlineProps {
  theme?: Theme;
  'aria-required'?: boolean | 'false' | 'true';
}

// ── Inline styles ────────────────────────────────────────────────────────────

const outlineInjectStyle = (prefixCls: string, mtPrefixCls: string) => `
  .${prefixCls}-input-number-input {
    width: 100%;
    padding: 4px 0;
  }

  &.${prefixCls}-${mtPrefixCls}-outline-disabled {
    .${prefixCls}-${mtPrefixCls}-number-range-disabled {
      .${prefixCls}-${mtPrefixCls}-number-range-separator {
        background-color: initial;
      }

      .${prefixCls}-input-number-disabled {
        background-color: initial;
      }
    }
  }
`;

// ── Core component ───────────────────────────────────────────────────────────

function sortRangeValue(value: RangeNumberVal): RangeNumberVal {
  if (value[0] == null || value[1] == null) return value;
  return value[0] <= value[1] ? value : [value[1], value[0]];
}

function RangeNumberCore(props: RangeNumberCoreProps) {
  const [val, setVal] = useState<RangeNumberVal>([null, null]);
  const {
    value,
    placeholder,
    disabled,
    variant = 'outlined',
    className,
    onChange,
    beforeInputNumberProps,
    afterInputNumberProps,
  } = props;

  const { prefixCls, mtPrefixCls, token } = usePrefixCls();
  const { status: contextStatus } = useContext(FormItemInputContext);

  useEffect(() => {
    setVal(value ?? [null, null]);
  }, [value]);

  const classname = cx(
    `${prefixCls}-${mtPrefixCls}-number-range`,
    getRangeNumberStyle(token, prefixCls),
    disabled ? `${prefixCls}-${mtPrefixCls}-number-range-disabled` : undefined,
    variant === 'borderless' ? `${prefixCls}-${mtPrefixCls}-number-range-borderless` : undefined,
    contextStatus ? `${prefixCls}-${mtPrefixCls}-number-range-${contextStatus}` : undefined,
    className,
  );

  const triggerChange = (nextValue: RangeNumberVal) => {
    setVal(nextValue);
    onChange?.(nextValue);
  };

  const handleBeforeInputNumberChange = (nextBeforeValue: number | null) => {
    triggerChange([nextBeforeValue, val[1]]);
  };

  const handleAfterInputNumberChange = (nextAfterValue: number | null) => {
    triggerChange([val[0], nextAfterValue]);
  };

  const handleBlur = () => {
    const sortedValue = sortRangeValue(val);
    if (sortedValue === val) return;
    triggerChange(sortedValue);
  };

  const handleBeforeInputNumberBlur: NonNullable<InputNumberProps<number>['onBlur']> = () => {
    handleBlur();
  };

  const handleAfterInputNumberBlur: NonNullable<InputNumberProps<number>['onBlur']> = () => {
    handleBlur();
  };

  return (
    <div className={classname}>
      <Space.Compact>
        <InputNumber
          {...beforeInputNumberProps}
          disabled={disabled}
          placeholder={placeholder && placeholder[0]}
          variant="borderless"
          value={val[0]}
          onChange={handleBeforeInputNumberChange}
          onBlur={handleBeforeInputNumberBlur}
          styles={{ root: { outline: 'none' } }}
        />
        <div className={`${prefixCls}-${mtPrefixCls}-number-range-separator`}>
          <SwapRightOutlined />
        </div>
        <InputNumber
          {...afterInputNumberProps}
          disabled={disabled}
          placeholder={placeholder && placeholder[1]}
          variant="borderless"
          value={val[1]}
          onChange={handleAfterInputNumberChange}
          onBlur={handleAfterInputNumberBlur}
          styles={{ root: { outline: 'none' } }}
        />
      </Space.Compact>
    </div>
  );
}

// ── Public export ─────────────────────────────────────────────────────────────

export default function RangeNumberExt(props: RangeNumberExtProps) {
  const { className, theme, outline, label, isRequired, disabled, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useTokenExt(theme);
  const { styles, cx: stylesCx } = useStyles({ theme: finTheme, tokenExt });
  const { mtPrefixCls } = usePrefixCls();

  if (outline) {
    return renderWithTheme(
      theme,
      themeConfig,
      <OutLineWrapper
        label={label}
        injectStyle={prefixCls => outlineInjectStyle(prefixCls, mtPrefixCls)}
        disabled={disabled}
        isRequired={isRequired ?? restProps['aria-required'] === 'true'}
        className={stylesCx(styles.outline, className)}
        theme={finTheme}
        tokenExt={tokenExt}
      >
        <RangeNumberCore {...restProps} disabled={disabled} variant="borderless" />
      </OutLineWrapper>,
    );
  }

  return renderWithTheme(
    theme,
    themeConfig,
    <RangeNumberCore
      {...restProps}
      disabled={disabled}
      className={stylesCx(styles.root, className)}
    />,
  );
}
