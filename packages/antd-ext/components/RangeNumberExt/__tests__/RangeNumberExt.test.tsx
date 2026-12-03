import { fireEvent, render } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import RangeNumberExt, { type RangeNumberVal } from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('RangeNumberExt', () => {
  it('renders two InputNumber elements', () => {
    const { container } = renderWithProvider(<RangeNumberExt />);
    const inputs = container.querySelectorAll('input');
    expect(inputs.length).toBe(2);
  });

  it('value={[10, 20]} → both inputs reflect the values', () => {
    const { container } = renderWithProvider(<RangeNumberExt value={[10, 20]} />);
    const inputs = container.querySelectorAll('input');
    expect((inputs[0] as HTMLInputElement).value).toBe('10');
    expect((inputs[1] as HTMLInputElement).value).toBe('20');
  });

  it('onChange is called when either value changes', () => {
    const onChange = vi.fn();
    const { container } = renderWithProvider(
      <RangeNumberExt value={[null, null]} onChange={onChange} />,
    );
    const inputs = container.querySelectorAll('input');
    fireEvent.change(inputs[0], { target: { value: '5' } });
    expect(onChange).toHaveBeenCalled();
  });

  it('clears both inputs when controlled value becomes undefined', () => {
    const { container, rerender } = renderWithProvider(<RangeNumberExt value={[10, 20]} />);
    const inputs = container.querySelectorAll('input');

    rerender(
      <ConfigProvider>
        <RangeNumberExt value={undefined} />
      </ConfigProvider>,
    );

    expect((inputs[0] as HTMLInputElement).value).toBe('');
    expect((inputs[1] as HTMLInputElement).value).toBe('');
  });

  it('sorts values on blur without mutating the incoming value array', () => {
    const onChange = vi.fn();
    const value: RangeNumberVal = [20, 10];
    const { container } = renderWithProvider(<RangeNumberExt value={value} onChange={onChange} />);
    const inputs = container.querySelectorAll('input');

    fireEvent.blur(inputs[0]);

    expect(onChange).toHaveBeenCalledWith([10, 20]);
    expect(value).toEqual([20, 10]);
  });

  it('updates the range value from the first child input', () => {
    const onChange = vi.fn();
    const { container } = renderWithProvider(
      <RangeNumberExt
        value={[null, null]}
        onChange={onChange}
        beforeInputNumberProps={{ min: 0, max: 10 }}
      />,
    );
    const inputs = container.querySelectorAll('input');

    fireEvent.change(inputs[0], { target: { value: '5' } });

    expect(onChange).toHaveBeenCalledWith([5, null]);
  });

  it('disabled=true disables both inputs', () => {
    const { container } = renderWithProvider(<RangeNumberExt disabled />);
    const inputs = container.querySelectorAll('input');
    expect((inputs[0] as HTMLInputElement).disabled).toBe(true);
    expect((inputs[1] as HTMLInputElement).disabled).toBe(true);
  });

  it('placeholder={["min", "max"]} shows correct placeholders', () => {
    const { container } = renderWithProvider(<RangeNumberExt placeholder={['min', 'max']} />);
    const inputs = container.querySelectorAll('input');
    expect((inputs[0] as HTMLInputElement).placeholder).toBe('min');
    expect((inputs[1] as HTMLInputElement).placeholder).toBe('max');
  });
});
