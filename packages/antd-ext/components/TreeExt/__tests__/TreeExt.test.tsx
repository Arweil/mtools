import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import TreeExt from '../TreeExt';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

const treeData = [
  {
    key: '1',
    title: 'Parent Node',
    children: [
      { key: '1-1', title: 'Child A' },
      { key: '1-2', title: 'Child B' },
    ],
  },
  { key: '2', title: 'Another Node' },
];

describe('TreeExt', () => {
  it('renders without crash with basic treeData', () => {
    const { container } = renderWithProvider(<TreeExt treeData={treeData} />);
    expect(container).toBeTruthy();
  });

  it('renders top-level node titles', () => {
    renderWithProvider(<TreeExt treeData={treeData} />);
    expect(screen.getByText('Parent Node')).toBeTruthy();
    expect(screen.getByText('Another Node')).toBeTruthy();
  });

  it('renders without crash with empty treeData', () => {
    const { container } = renderWithProvider(<TreeExt treeData={[]} />);
    expect(container).toBeTruthy();
  });

  it('getNodeMore: more button (EllipsisOutlined) renders on each node when provided', () => {
    const getNodeMore = vi.fn(() => ({
      menu: { items: [{ key: 'edit', label: 'Edit' }] },
    }));

    const { container } = renderWithProvider(
      <TreeExt treeData={treeData} getNodeMore={getNodeMore} />,
    );

    // getNodeMore is called for each node during DFS
    expect(getNodeMore).toHaveBeenCalled();
    // EllipsisOutlined renders as an SVG inside ant-btn area
    expect(container.querySelector('.anticon-ellipsis')).toBeTruthy();
  });

  it('warns when getNodeMore is not a function', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    renderWithProvider(<TreeExt treeData={treeData} getNodeMore={'not-a-fn' as any} />);

    expect(warn).toHaveBeenCalledWith('[warn]: getNodeMore should be a function');
    warn.mockRestore();
  });
});
