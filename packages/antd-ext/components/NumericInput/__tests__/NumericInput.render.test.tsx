import { fireEvent, render } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import ConfigProviderExt from '../../ConfigProviderExt';
import NumericInput from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('NumericInput', () => {
  it('does not pass outline props to the inner input', () => {
    const { container } = renderWithProvider(
      <NumericInput outline label="Amount" isRequired data-testid="amount" />,
    );
    const input = container.querySelector('input');

    expect(input).not.toHaveAttribute('outline');
    expect(input).not.toHaveAttribute('label');
    expect(input).not.toHaveAttribute('isRequired');
  });

  it('formats display value and emits raw value when thousandths are enabled', () => {
    const onChange = vi.fn();
    const { container } = renderWithProvider(<NumericInput needThousandths onChange={onChange} />);
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '1234' } });

    expect(input.value).toBe('1,234');
    expect(onChange).toHaveBeenCalledWith('1234');
  });

  it('auto-fixes decimal precision on blur', () => {
    const onChange = vi.fn();
    const { container } = renderWithProvider(
      <NumericInput precision={2} autoFix onChange={onChange} />,
    );
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '1.2' } });
    fireEvent.blur(input);

    expect(input.value).toBe('1.20');
    expect(onChange).toHaveBeenLastCalledWith('1.20');
  });

  it('formats string defaultValue on first render', () => {
    const { container } = renderWithProvider(
      <NumericInput defaultValue="1234.5" needThousandths precision={2} />,
    );
    const input = container.querySelector('input') as HTMLInputElement;

    expect(input.value).toBe('1,234.5');
  });

  it('clears the displayed value when controlled value becomes undefined', () => {
    const { container, rerender } = renderWithProvider(
      <NumericInput value="1234" needThousandths />,
    );
    const input = container.querySelector('input') as HTMLInputElement;

    expect(input.value).toBe('1,234');

    rerender(
      <ConfigProvider>
        <NumericInput value={undefined} needThousandths />
      </ConfigProvider>,
    );

    expect(input.value).toBe('');
  });

  it('clamps input to precision on change', () => {
    const { container } = renderWithProvider(<NumericInput precision={2} />);
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '1.2345' } });

    expect(input.value).toBe('1.23');
  });

  it('preserves negative sign on change', () => {
    const { container } = renderWithProvider(<NumericInput />);
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '-12.5' } });

    expect(input.value).toBe('-12.5');
  });

  it('renders outline wrapper with label', () => {
    const { container } = renderWithProvider(<NumericInput outline label="金额" />);
    const label = container.querySelector('label');

    expect(label).toHaveTextContent('金额');

    const input = container.querySelector('input');
    expect(input).toBeInTheDocument();
  });

  it('formats value under themeExt context', () => {
    const { container } = render(
      <ConfigProviderExt themeExt="hermes">
        <NumericInput needThousandths precision={2} />
      </ConfigProviderExt>,
    );
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '1234' } });

    expect(input.value).toBe('1,234');
  });

  it('allows decimal point after blur and refocus (controlled)', () => {
    const onChange = vi.fn();
    function Wrapper() {
      const [value, setValue] = React.useState<string | undefined>();
      return (
        <NumericInput
          needThousandths
          precision={2}
          value={value}
          onChange={v => {
            setValue(v);
            onChange(v);
          }}
        />
      );
    }
    const { container } = renderWithProvider(<Wrapper />);
    const input = container.querySelector('input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '123' } });
    fireEvent.blur(input);
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: '123.' } });

    expect(input.value).toBe('123.');
  });
});
