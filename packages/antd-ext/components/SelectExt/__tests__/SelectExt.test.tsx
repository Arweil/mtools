import { fireEvent, render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import SelectExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('SelectExt', () => {
  it('multipleCheckbox=true renders checkbox-style wrapper class', async () => {
    const { container } = renderWithProvider(
      <SelectExt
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

  it('merges popup class through classNames.popup.root', async () => {
    const { container } = renderWithProvider(
      <SelectExt
        open
        classNames={{ popup: { root: 'custom-popup-root' } }}
        options={[{ value: '1', label: 'Item 1' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    expect(await screen.findByText('Item 1')).toBeInTheDocument();
    const popup = container.querySelector('.custom-popup-root');
    expect(popup).not.toBeNull();
    expect(popup?.className.split(' ').length).toBeGreaterThan(1);
  });

  it('supports function classNames without dropping SelectExt popup class', async () => {
    const { container } = renderWithProvider(
      <SelectExt
        open
        classNames={() => ({ popup: { root: 'function-popup-root' } })}
        options={[{ value: '1', label: 'Item 1' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    expect(await screen.findByText('Item 1')).toBeInTheDocument();
    const popup = container.querySelector('.function-popup-root');
    expect(popup).not.toBeNull();
    expect(popup?.className.split(' ').length).toBeGreaterThan(1);
  });

  it('renders notFoundContent when options list is empty and dropdown opened', async () => {
    renderWithProvider(
      <SelectExt open options={[]} getPopupContainer={node => node.parentElement!} />,
    );
    // NotFoundContent is rendered by default when there are no options
    const notFound = await screen.findByText(/暂无数据|No Data|no data|not found/i);
    expect(notFound).toBeInTheDocument();
  });

  it('uses showSearch object config without top-level deprecated search props', async () => {
    renderWithProvider(
      <SelectExt
        open
        showSearch={{ searchValue: 'Beta' }}
        options={[
          { value: '1', label: 'Alpha' },
          { value: '2', label: 'Beta' },
        ]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    expect(await screen.findByText('Beta')).toBeInTheDocument();
    expect(screen.queryByText('Alpha')).toBeNull();
  });

  it('allows user showSearch.filterOption to override SelectExt default filtering', async () => {
    renderWithProvider(
      <SelectExt
        open
        showSearch={{
          searchValue: 'Alpha',
          filterOption: (_inputValue, option) => option?.value === '2',
        }}
        options={[
          { value: '1', label: 'Alpha' },
          { value: '2', label: 'Beta' },
        ]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    expect(await screen.findByText('Beta')).toBeInTheDocument();
    expect(screen.queryByText('Alpha')).toBeNull();
  });

  it('outline mode still calls user onOpenChange', () => {
    const onOpenChange = vi.fn();
    renderWithProvider(
      <SelectExt
        outline
        label="Select"
        onOpenChange={onOpenChange}
        options={[{ value: '1', label: 'Item 1' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    fireEvent.mouseDown(screen.getByRole('combobox'));

    expect(onOpenChange).toHaveBeenCalledWith(true);
  });
});
