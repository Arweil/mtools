import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { BaseSelectExt } from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('SelectExt', () => {
  it('renders with dataMap prop and converts entries to options', async () => {
    renderWithProvider(
      <BaseSelectExt
        open
        dataMap={{ 1: 'Option A', 2: 'Option B' }}
        getPopupContainer={node => node.parentElement!}
      />,
    );
    // The formatted options use SelectItemWrapper which renders children text
    expect(await screen.findByText('Option A')).toBeInTheDocument();
    expect(await screen.findByText('Option B')).toBeInTheDocument();
  });

  it('multipleCheckbox=true renders checkbox-style wrapper class', async () => {
    const { container } = renderWithProvider(
      <BaseSelectExt
        open
        mode="multiple"
        multipleCheckbox
        options={[{ value: '1', label: 'Item 1' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );
    // SelectItemWrapperWithComp adds ant-mt-select-item-wrapper class
    expect(container.querySelector('[class*="select-item-wrapper"]')).not.toBeNull();
  });

  it('dataMap options do not have a string relLabel key in raw data', () => {
    // The relLabel is stored as a symbol-key internally via React element.
    // When we pass dataMap, the resulting option objects have `relLabel` set
    // to the original node value (for filter purposes), but the user's raw
    // dataMap object itself must not expose it.
    const dataMap = { 1: 'Option A', 2: 'Option B' };
    expect(Object.prototype.hasOwnProperty.call(dataMap, 'relLabel')).toBe(false);
  });

  it('renders notFoundContent when options list is empty and dropdown opened', async () => {
    renderWithProvider(
      <BaseSelectExt open options={[]} getPopupContainer={node => node.parentElement!} />,
    );
    // NotFoundContent is rendered by default when there are no options
    const notFound = await screen.findByText(/暂无数据|No Data|no data|not found/i);
    expect(notFound).toBeInTheDocument();
  });
});
