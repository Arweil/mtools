import { render, screen, waitFor } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import type { ColumnsTypeExt } from '../index';
import TableExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

const baseColumns: ColumnsTypeExt<any>[] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
];

const baseData = [
  { key: '1', name: 'Alice', age: 30 },
  { key: '2', name: 'Bob', age: 25 },
];

describe('TableExt', () => {
  it('renders data rows', () => {
    renderWithProvider(<TableExt columns={baseColumns} dataSource={baseData} pagination={false} />);
    expect(screen.getByText('Alice')).toBeTruthy();
    expect(screen.getByText('Bob')).toBeTruthy();
  });

  it('renders column headers', () => {
    renderWithProvider(<TableExt columns={baseColumns} dataSource={baseData} pagination={false} />);
    expect(screen.getByText('Name')).toBeTruthy();
    expect(screen.getByText('Age')).toBeTruthy();
  });

  it('hidden column is not rendered', () => {
    const columns: ColumnsTypeExt<any>[] = [
      { title: 'Name', dataIndex: 'name', key: 'name' },
      { title: 'Secret', dataIndex: 'secret', key: 'secret', hidden: true },
    ];
    renderWithProvider(
      <TableExt
        columns={columns}
        dataSource={[{ key: '1', name: 'Alice', secret: 'hidden-value' }]}
        pagination={false}
      />,
    );
    expect(screen.queryByText('Secret')).toBeNull();
    expect(screen.getByText('Name')).toBeTruthy();
  });

  it('summaryWithLoading prop receives fetching state', async () => {
    const summaryFn = vi.fn(() => null);
    renderWithProvider(
      <TableExt
        columns={baseColumns}
        dataSource={baseData}
        pagination={false}
        summaryWithLoading={summaryFn}
      />,
    );
    await waitFor(() => {
      expect(summaryFn).toHaveBeenCalled();
    });
    // fetching=false initially (useSkeleton not set)
    const [, fetchingArg] = summaryFn.mock.calls[0];
    expect(fetchingArg).toBe(false);
  });

  it('useEmpty=true with empty dataSource renders empty state', () => {
    renderWithProvider(
      <TableExt
        columns={baseColumns}
        dataSource={[]}
        pagination={false}
        useEmpty
        emptyDesc="暂无数据"
      />,
    );
    expect(screen.getByText('暂无数据')).toBeTruthy();
  });

  it('renders with no columns/data without crash', () => {
    const { container } = renderWithProvider(<TableExt />);
    expect(container).toBeTruthy();
  });
});
