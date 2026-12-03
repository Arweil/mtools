import { render } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import RadioGroupExt from '../index';

const options = [
  { label: 'Hangzhou', value: 'Hangzhou' },
  { label: 'Shanghai', value: 'Shanghai' },
];

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('RadioGroupExt', () => {
  it('keeps native radio style by default even with mapped themes', () => {
    const { container } = renderWithProvider(<RadioGroupExt theme="hermes" options={options} />);

    expect(container.querySelector('.ant-radio-button-wrapper')).toBeNull();
    expect(container.querySelector('.ant-radio-wrapper')).toBeInTheDocument();
  });

  it('uses button style when optionType="button"', () => {
    const { container } = renderWithProvider(
      <RadioGroupExt theme="hermes" optionType="button" options={options} />,
    );

    expect(container.querySelector('.ant-radio-button-wrapper')).toBeInTheDocument();
  });

  it('only attaches extension button class for optionType="button" with active theme', () => {
    // native radio with theme: no acss- class
    const { rerender } = renderWithProvider(<RadioGroupExt theme="hermes" options={options} />);
    const nativeGroup = document.querySelector('.ant-radio-group');
    expect(nativeGroup?.className).not.toContain('acss-');

    // button style with theme: acss- class applied
    rerender(
      <ConfigProvider>
        <RadioGroupExt theme="hermes" optionType="button" options={options} />
      </ConfigProvider>,
    );
    const themedButtonGroup = document.querySelector('.ant-radio-group');
    expect(themedButtonGroup?.className).toContain('acss-');

    // button style without theme: no acss- class
    rerender(
      <ConfigProvider>
        <RadioGroupExt optionType="button" options={options} />
      </ConfigProvider>,
    );
    const noThemeButtonGroup = document.querySelector('.ant-radio-group');
    expect(noThemeButtonGroup?.className).not.toContain('acss-');
  });

  it('does not leak the extension theme prop to DOM', () => {
    const { container } = renderWithProvider(<RadioGroupExt theme="hermes" options={options} />);

    expect(container.querySelector('[theme]')).toBeNull();
  });

  it('renders without theme (no-theme scenario)', () => {
    const { container } = renderWithProvider(<RadioGroupExt options={options} />);

    expect(container.querySelector('.ant-radio-wrapper')).toBeInTheDocument();
    expect(container.querySelector('[theme]')).toBeNull();
  });

  it('merges custom className with extension class', () => {
    const { container } = renderWithProvider(
      <RadioGroupExt theme="hermes" optionType="button" className="custom-cls" options={options} />,
    );

    const group = container.querySelector('.ant-radio-group');
    expect(group?.className).toContain('custom-cls');
    expect(group?.className).toContain('acss-');
  });
});
