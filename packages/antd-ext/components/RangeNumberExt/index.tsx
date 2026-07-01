import type { ValueType } from '@rc-component/mini-decimal';
import type { InputNumberProps } from 'antd';
import { ConfigProvider, InputNumber, Space } from 'antd';
import { FormItemInputContext } from 'antd/es/form/context';
import classNames from 'classnames';
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import OutLineWrapper from '../OutLineWrapper';
import { SwapRightOutlined } from '../icon';
import { useMapTheme, usePrefixCls } from '../utils';
import { css } from '../utils/emotion';
import useStyles from './useStyles';
import { getRangeNumberStyle } from './style';

// ── Types ────────────────────────────────────────────────────────────────────

export type RangeNumberVal = [number | null, number | null];

export interface RangeNumberExtProps {
  value?: RangeNumberVal;
  onChange?: (val: RangeNumberVal) => void;
  placeholder?: [string, string];
  disabled?: boolean;
  bordered?: boolean;
  className?: string;
  beforeInputNumberProps?: InputNumberProps;
  afterInputNumberProps?: InputNumberProps;
}

export interface OutlineProps {
  outline?: boolean;
  label?: string;
  isRequired?: boolean;
}

export interface RangeNumberExtMixProps extends RangeNumberExtProps, OutlineProps {
  theme?: Theme;
}

// ── Inline styles ────────────────────────────────────────────────────────────

const outlineInjectStyle = (prefixCls: string, mtPrefixCls: string) => css`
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

function isNoVal(val: number | null | undefined) {
  return val === undefined || val === null;
}

function RangeNumberCore(props: RangeNumberExtProps) {
  const [val, setVal] = useState<RangeNumberVal>([null, null]);
  const {
    value,
    placeholder,
    disabled,
    bordered = true,
    className,
    onChange,
    beforeInputNumberProps,
    afterInputNumberProps,
  } = props;

  const { prefixCls, mtPrefixCls, token } = usePrefixCls();
  const { status: contextStatus } = useContext(FormItemInputContext);

  useEffect(() => {
    if (value !== undefined) setVal(value);
  }, [value]);

  const classname = useMemo(
    () =>
      classNames(
        `${prefixCls}-${mtPrefixCls}-number-range`,
        getRangeNumberStyle(token, prefixCls),
        disabled ? `${prefixCls}-${mtPrefixCls}-number-range-disabled` : undefined,
        bordered ? undefined : `${prefixCls}-${mtPrefixCls}-number-range-borderless`,
        contextStatus ? `${prefixCls}-${mtPrefixCls}-number-range-${contextStatus}` : undefined,
        className,
      ),
    [token, prefixCls, disabled, bordered, contextStatus, className, mtPrefixCls],
  );

  const onBeforeInputNumberChange = useCallback(
    (_val: ValueType | null) => {
      const valCopy: RangeNumberVal = [...val];
      valCopy[0] = _val as number;
      setVal(valCopy);
      onChange && onChange(valCopy);
    },
    [val, onChange],
  );

  const onAfterInputNumberChange = useCallback(
    (_val: ValueType | null) => {
      const valCopy: RangeNumberVal = [...val];
      valCopy[1] = _val as number;
      setVal(valCopy);
      onChange && onChange(valCopy);
    },
    [val, onChange],
  );

  const onBlur = useCallback(() => {
    if (val === undefined || val.length < 2 || isNoVal(val[0]) || isNoVal(val[1])) return;
    const finVal: RangeNumberVal = [...val.sort((a, b) => (a || 0) - (b || 0))];
    setVal(finVal);
    onChange && onChange(finVal);
  }, [val, onChange]);

  return (
    <div className={classname}>
      <Space.Compact>
        <InputNumber
          {...beforeInputNumberProps}
          disabled={disabled}
          placeholder={placeholder && placeholder[0]}
          variant="borderless"
          value={val[0]}
          onChange={onBeforeInputNumberChange}
          onBlur={onBlur}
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
          onChange={onAfterInputNumberChange}
          onBlur={onBlur}
        />
      </Space.Compact>
    </div>
  );
}

// ── Public export ─────────────────────────────────────────────────────────────

export default function RangeNumberExt(props: RangeNumberExtMixProps) {
  const { className, theme, outline, label, isRequired, disabled, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });
  const { mtPrefixCls } = usePrefixCls();

  if (outline) {
    return (
      <ConfigProvider theme={themeConfig}>
        <OutLineWrapper
          label={label}
          injectStyle={(prefixCls) => outlineInjectStyle(prefixCls, mtPrefixCls)}
          disabled={disabled}
          isRequired={isRequired ?? restProps['aria-required'] === 'true'}
          className={cx(styles.outline, className)}
        >
          <RangeNumberCore {...restProps} disabled={disabled as boolean} bordered={false} />
        </OutLineWrapper>
      </ConfigProvider>
    );
  }

  return (
    <ConfigProvider theme={themeConfig}>
      <RangeNumberCore {...restProps} disabled={disabled as boolean} className={cx(styles.root, className)} />
    </ConfigProvider>
  );
}
