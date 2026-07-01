import useCursor from '@rc-component/input-number/es/hooks/useCursor';
import type { InputProps, InputRef } from 'antd';
import { ConfigProvider, Input } from 'antd';
import { useLayoutUpdateEffect } from 'rc-util/es/hooks/useLayoutEffect';
import React, { useCallback, useEffect, useState } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import OutLineWrapper from '../OutLineWrapper';
import { useMapTheme } from '../utils';
import { css } from '../utils/emotion';

// ── formatNumber util ────────────────────────────────────────────────────────

export function formatNumber(
  val: string,
  fixedNumber: number | undefined,
  devision: number,
) {
  if (Object.prototype.toString.call(val) !== '[object String]') return '';
  let result = val;
  if (fixedNumber === 0) {
    result = result.replace(/[^\d\-]/g, '');
  } else {
    result = result.replace(/[^\d\.\-]/g, '');
  }
  result = result.replace(/^\./g, '');
  result = result.replace(/\.{2,}/g, '.');
  result = result.replace('.', '$#$').replace(/\./g, '').replace('$#$', '.');
  if (result.startsWith('-')) {
    result = result.replace('-', '$#$').replace(/\-/g, '').replace('$#$', '-');
  } else {
    result = result.replace(/\-/g, '');
  }
  if (result.indexOf('.') < 0 && result.startsWith('0') && result.length > 1) {
    result = result.replace('0', '');
  }
  if (
    fixedNumber !== undefined &&
    result.indexOf('.') > -1 &&
    result.length - result.indexOf('.') - 1 > fixedNumber
  ) {
    const [int, float] = result.split('.');
    if (float === undefined) {
      result = `${result}.${new Array(fixedNumber).fill('0').join('')}`;
    } else {
      result = `${int}.${float.slice(0, fixedNumber)}`;
    }
  }
  const devisionRule = new RegExp(`\\B(?=(\\d{${devision}})+(?!\\d))`, 'g');
  if (result.indexOf('.') > -1) {
    const [int, float] = result.split('.');
    return devision ? `${int.replace(devisionRule, ',')}.${float}` : result;
  }
  return devision ? result.replace(devisionRule, ',') : result;
}

// ── Types ────────────────────────────────────────────────────────────────────

export interface ProInputNumberProps extends Omit<InputProps, 'onChange'> {
  precision?: number;
  needThousandths?: boolean;
  autoFix?: boolean;
  onChange?: (value: string) => void;
  bordered?: boolean;
}

export interface OutlineProps {
  outline?: boolean;
  label?: string;
  isRequired?: boolean;
}

export interface ProInputNumberMixinProps extends ProInputNumberProps, OutlineProps {
  theme?: Theme;
}

// ── Inline styles ────────────────────────────────────────────────────────────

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
`;

// ── Core component ───────────────────────────────────────────────────────────

function ProInputNumberCore(props: ProInputNumberProps) {
  const { precision, needThousandths, autoFix, ...restProps } = props;
  const { value, placeholder, onChange, onBlur = () => {}, onFocus = () => {} } = restProps;
  const [val, setVal] = useState<string | undefined>();
  const [focus, setFocus] = useState<boolean>(false);
  const inputRef = React.useRef<InputRef>(null);
  // @ts-ignore
  const [recordCursor, restoreCursor] = useCursor(inputRef.current?.input, focus);

  useEffect(() => {
    if (typeof value !== 'undefined') {
      const v = formatNumber(
        typeof value !== 'string' ? String(value) : value,
        precision,
        needThousandths ? 3 : 0,
      );
      setVal(v);
    }
  }, [precision, needThousandths, value]);

  useLayoutUpdateEffect(function () {
    if (needThousandths) restoreCursor();
  }, [val]);

  const _onChange: React.ChangeEventHandler<HTMLInputElement> = useCallback(
    e => {
      recordCursor();
      let _v = e.target.value;
      const v = formatNumber(_v, precision, needThousandths ? 3 : 0);
      if (needThousandths) {
        _v = v.replace(/\$\s?|(,*)/g, '');
      } else {
        _v = v;
      }
      setVal(v);
      onChange && onChange(_v);
    },
    [precision, needThousandths, recordCursor, onChange],
  );

  const _onBlur: React.FocusEventHandler<HTMLInputElement> = useCallback(
    e => {
      setFocus(false);
      if (val !== undefined && val !== '' && val !== '-' && precision !== undefined && autoFix) {
        const [, float = ''] = val.split('.');
        if (precision > float?.length) {
          const _v = `${val.includes('.') ? val : val + '.'}${new Array(precision - float.length)
            .fill('0')
            .join('')}`;
          setVal(_v);
          onChange && onChange(needThousandths ? _v.replace(/\$\s?|(,*)/g, '') : _v);
        }
      }
      onBlur && onBlur(e);
    },
    [val, precision, autoFix, needThousandths, onChange, onBlur],
  );

  const _onFocus: React.FocusEventHandler<HTMLInputElement> = useCallback(
    e => {
      setFocus(true);
      onFocus && onFocus(e);
    },
    [onFocus],
  );

  return (
    <Input
      autoComplete="off"
      {...restProps}
      ref={inputRef}
      value={val}
      onChange={_onChange}
      onBlur={_onBlur}
      onFocus={_onFocus}
      placeholder={placeholder}
    />
  );
}

// ── Public export ────────────────────────────────────────────────────────────

export default function ProInputNumber(props: ProInputNumberMixinProps) {
  const { className, theme, outline, label, isRequired, disabled, ...restProps } = props;
  const { themeConfig } = useMapTheme({ theme });

  if (outline) {
    return (
      <ConfigProvider theme={themeConfig}>
        <OutLineWrapper
          label={label}
          injectStyle={outlineInjectStyle}
          disabled={disabled}
          isRequired={isRequired ?? restProps['aria-required'] === 'true'}
          className={className}
        >
          <ProInputNumberCore {...restProps} disabled={disabled} bordered={false} />
        </OutLineWrapper>
      </ConfigProvider>
    );
  }

  return (
    <ConfigProvider theme={themeConfig}>
      <ProInputNumberCore className={className} disabled={disabled} {...restProps} />
    </ConfigProvider>
  );
}
