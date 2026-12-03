import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import TreeExt from '../index';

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

  it('supports native TreeNode children without treeData', () => {
    renderWithProvider(
      <TreeExt>
        <TreeExt.TreeNode title="Children Node" key="children-node" />
      </TreeExt>,
    );

    expect(screen.getByText('Children Node')).toBeTruthy();
  });

  it('getNodeMore: more button (EllipsisOutlined) renders on each node when provided', () => {
    const getNodeMore = vi.fn(() => [{ key: 'edit', label: 'Edit' }]);

    const { container } = renderWithProvider(
      <TreeExt treeData={treeData} getNodeMore={getNodeMore} />,
    );

    // getNodeMore is called for each node during DFS
    expect(getNodeMore).toHaveBeenCalled();
    // EllipsisOutlined renders as an SVG inside ant-btn area
    expect(container.querySelector('.anticon-ellipsis')).toBeTruthy();
  });

  it('uses the TreeExt more class on getNodeMore button', () => {
    const getNodeMore = vi.fn(() => [{ key: 'edit', label: 'Edit' }]);

    const { container } = renderWithProvider(
      <TreeExt treeData={treeData} getNodeMore={getNodeMore} />,
    );

    expect(container.querySelector('[class*="tree-more"]')).not.toBeNull();
  });

  it('keeps getNodeMore interaction styles without an explicit extension theme', () => {
    const getNodeMore = vi.fn(() => [{ key: 'edit', label: 'Edit' }]);

    renderWithProvider(<TreeExt treeData={treeData} getNodeMore={getNodeMore} />);

    const styleText = Array.from(document.querySelectorAll('style'))
      .map(style => style.textContent)
      .join('\n');

    expect(styleText).toContain('--mt-tree-more-color');
    expect(styleText).toContain('display:none');
  });

  it('renders custom nodeMoreIcon and hides default icon', () => {
    const getNodeMore = vi.fn(() => [{ key: 'edit', label: 'Edit' }]);

    const { container } = renderWithProvider(
      <TreeExt
        treeData={treeData}
        getNodeMore={getNodeMore}
        nodeMoreIcon={<span data-testid="custom-icon">+</span>}
      />,
    );

    expect(container.querySelector('[data-testid="custom-icon"]')).not.toBeNull();
    expect(container.querySelector('.anticon-ellipsis')).toBeNull();
  });

  it('disables more button on disabled nodes', () => {
    const getNodeMore = vi.fn(() => [{ key: 'edit', label: 'Edit' }]);

    const { container } = renderWithProvider(
      <TreeExt
        treeData={[{ key: '1', title: 'Disabled Node', disabled: true }]}
        getNodeMore={getNodeMore}
      />,
    );

    const moreBtn = container.querySelector('button[class*="tree-more"]') as HTMLButtonElement;
    expect(moreBtn).toBeTruthy();
    expect(moreBtn).toBeDisabled();
  });

  it('types getNodeMore as a function', () => {
    const invalid = (
      <TreeExt
        treeData={treeData}
        // @ts-expect-error getNodeMore expects a function.
        getNodeMore="not-a-fn"
      />
    );

    expect(invalid).toBeTruthy();
  });
});
