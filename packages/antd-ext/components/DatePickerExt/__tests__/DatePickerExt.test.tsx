import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DatePickerExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('DatePickerExt', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('passes classNames.popup.root to DatePicker popup', () => {
    const { container } = renderWithProvider(
      <DatePickerExt
        open
        classNames={{ popup: { root: 'semantic-date-popup' } }}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    expect(container.querySelector('.semantic-date-popup')).toBeTruthy();
  });

  it('passes classNames.popup.root to RangePicker popup', () => {
    const { container } = renderWithProvider(
      <DatePickerExt.RangePicker
        open
        classNames={{ popup: { root: 'semantic-range-popup' } }}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    expect(container.querySelector('.semantic-range-popup')).toBeTruthy();
  });

  it('renders outline mode without leaking outline props to the picker DOM', () => {
    const { container } = renderWithProvider(
      <DatePickerExt outline label="Date" isRequired placeholder="请选择日期" />,
    );

    expect(container.querySelector('[outline]')).toBeNull();
    expect(container.querySelector('[isrequired]')).toBeNull();
  });

  it('does not mark RangePicker outline wrapper disabled when tuple disabled is all false', () => {
    const { container } = renderWithProvider(
      <DatePickerExt.RangePicker outline label="Range" disabled={[false, false]} />,
    );

    expect(container.querySelector('[class*="outline-disabled"]')).toBeNull();
  });

  it('renders picker variants without antd legacy usage warnings', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    renderWithProvider(
      <>
        <DatePickerExt.YearPicker />
        <DatePickerExt.QuarterPicker />
        <DatePickerExt.MonthPicker />
        <DatePickerExt.WeekPicker />
        <DatePickerExt.TimePicker />
      </>,
    );

    expect(consoleError.mock.calls.some(args => args.join(' ').includes('legacy usage'))).toBe(
      false,
    );
  });

  it('supports outline label props on picker variants', () => {
    const { container } = renderWithProvider(
      <DatePickerExt.MonthPicker outline label="Month" isRequired placeholder="Select month" />,
    );

    expect(screen.getByText('Month')).toBeTruthy();
    expect(container.querySelector('[outline]')).toBeNull();
    expect(container.querySelector('[isrequired]')).toBeNull();
  });

  it('infers required outline label from aria-required', () => {
    const { container } = renderWithProvider(
      <DatePickerExt outline label="Date" aria-required="true" />,
    );

    expect(container.querySelector('.ant-form-item-required')).toBeTruthy();
  });

  it('removes inner picker focus chrome in outline mode', () => {
    const { container } = renderWithProvider(<DatePickerExt outline label="Date" />);
    const picker = container.querySelector('.ant-picker');

    expect(picker).toHaveStyle({
      border: '0px',
      outline: 'none',
      boxShadow: 'none',
      background: 'transparent',
    });
  });

  it('keeps user styles.root override in outline mode', () => {
    const { container } = renderWithProvider(
      <DatePickerExt outline label="Date" styles={{ root: { border: '1px solid red' } }} />,
    );
    const picker = container.querySelector('.ant-picker');

    expect(picker).toHaveStyle({ border: '1px solid red' });
  });
});
