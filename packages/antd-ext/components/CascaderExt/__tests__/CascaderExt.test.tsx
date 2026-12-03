import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import CascaderExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('CascaderExt', () => {
  it('renders custom notFoundContent when options are empty', async () => {
    const { container } = renderWithProvider(
      <CascaderExt open options={[]} getPopupContainer={node => node.parentElement!} />,
    );

    expect(await screen.findByText(/暂无数据|No Data/i)).toBeInTheDocument();
    expect(container.querySelector('.ant-mt-empty')).toBeTruthy();
    expect(container.querySelector('.ant-mt-empty-description')).toBeTruthy();
  });

  it('passes classNames.popup.root to the popup', () => {
    const { container } = renderWithProvider(
      <CascaderExt
        open
        classNames={{ popup: { root: 'semantic-popup' } }}
        options={[{ value: 'zhejiang', label: 'Zhejiang' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    const popup = container.querySelector('.semantic-popup');

    expect(popup).toBeTruthy();
  });

  it('merges user styles.popup.root with default popup styles', () => {
    const { container } = renderWithProvider(
      <CascaderExt
        open
        classNames={{ popup: { root: 'semantic-popup' } }}
        styles={{ popup: { root: { minHeight: 180 } } }}
        options={[{ value: 'zhejiang', label: 'Zhejiang' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    const popup = container.querySelector<HTMLElement>('.semantic-popup');

    expect(popup).toBeTruthy();
    expect(popup?.style.minHeight).toBe('180px');
  });

  it('removes antd cascader menu item max width by default', () => {
    const { container } = renderWithProvider(
      <CascaderExt
        open
        classNames={{ popup: { listItem: 'semantic-list-item' } }}
        options={[{ value: 'zhejiang', label: 'Zhejiang' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    const listItem = container.querySelector<HTMLElement>('.semantic-list-item');

    expect(listItem).toBeTruthy();
    expect(listItem?.style.width).toBe('100%');
    expect(listItem?.style.maxWidth).toBe('none');
  });

  it('allows users to override styles.popup.listItem', () => {
    const { container } = renderWithProvider(
      <CascaderExt
        open
        classNames={{ popup: { listItem: 'semantic-list-item' } }}
        styles={{ popup: { listItem: { width: 240, maxWidth: 240 } } }}
        options={[{ value: 'zhejiang', label: 'Zhejiang' }]}
        getPopupContainer={node => node.parentElement!}
      />,
    );

    const listItem = container.querySelector<HTMLElement>('.semantic-list-item');

    expect(listItem).toBeTruthy();
    expect(listItem?.style.width).toBe('240px');
    expect(listItem?.style.maxWidth).toBe('240px');
  });
});
