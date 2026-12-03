import type { InputRef } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import type { InputExtProps, OutlineProps } from '../InputExt';
import InputExt from '../InputExt';
import { useCursor } from '../utils/useCursor';
import { useUpdateLayoutEffect } from '../utils/useUpdateLayoutEffect';
import { formatNumber, stripThousandths } from './formatNumber';

export type { OutlineProps };

export interface NumericInputProps
  extends Omit<InputExtProps, 'defaultValue' | 'onChange' | 'value'> {
  value?: string;
  defaultValue?: string;
  precision?: number;
  needThousandths?: boolean;
  autoFix?: boolean;
  onChange?: (value: string) => void;
}

export default function NumericInput(props: NumericInputProps) {
  const {
    precision,
    needThousandths,
    autoFix,
    value,
    defaultValue,
    placeholder,
    onChange,
    onBlur = () => {},
    onFocus = () => {},
    ...restProps
  } = props;
  const isControlled = Object.prototype.hasOwnProperty.call(props, 'value');
  const [val, setVal] = useState<string | undefined>(() =>
    defaultValue === undefined
      ? undefined
      : formatNumber(defaultValue, precision, needThousandths ? 3 : 0),
  );
  const [focus, setFocus] = useState<boolean>(false);
  const inputRef = useRef<InputRef>(null);
  const [recordCursor, restoreCursor] = useCursor(
    inputRef.current?.input as HTMLInputElement | undefined,
    focus,
  );

  useEffect(() => {
    if (!isControlled) return;
    setVal(
      value === undefined ? undefined : formatNumber(value, precision, needThousandths ? 3 : 0),
    );
  }, [isControlled, precision, needThousandths, value]);

  useUpdateLayoutEffect(
    function () {
      if (needThousandths) restoreCursor();
    },
    [val],
  );

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = e => {
    recordCursor();
    const formattedValue = formatNumber(e.target.value, precision, needThousandths ? 3 : 0);
    setVal(formattedValue);
    onChange?.(needThousandths ? stripThousandths(formattedValue) : formattedValue);
  };

  const handleBlur: React.FocusEventHandler<HTMLInputElement> = e => {
    setFocus(false);
    if (val !== undefined && val !== '' && val !== '-' && precision !== undefined && autoFix) {
      const [, float = ''] = val.split('.');
      if (precision > float.length) {
        const fixedValue = `${val.includes('.') ? val : `${val}.`}${''.padEnd(
          precision - float.length,
          '0',
        )}`;
        setVal(fixedValue);
        onChange?.(needThousandths ? stripThousandths(fixedValue) : fixedValue);
      }
    }
    onBlur(e);
  };

  const handleFocus: React.FocusEventHandler<HTMLInputElement> = e => {
    setFocus(true);
    onFocus(e);
  };

  return (
    <InputExt
      {...restProps}
      ref={inputRef}
      value={val}
      onChange={handleChange}
      onBlur={handleBlur}
      onFocus={handleFocus}
      placeholder={placeholder}
    />
  );
}
