import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import type { ColumnsTypeExt } from '../index';
import TableExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

interface RowData {
  key: string;
  name: string;
  age?: number;
  secret?: string;
}

const baseColumns: ColumnsTypeExt<RowData>[] = [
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
    const columns: ColumnsTypeExt<RowData>[] = [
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

  it('summary cells render skeleton during first-screen skeleton', () => {
    renderWithProvider(
      <TableExt
        columns={baseColumns}
        dataSource={[]}
        useSkeleton
        loading
        pagination={false}
        summary={() => (
          <TableExt.Summary.Row>
            <TableExt.Summary.Cell index={0}>合计</TableExt.Summary.Cell>
            <TableExt.Summary.Cell index={1}>100</TableExt.Summary.Cell>
          </TableExt.Summary.Row>
        )}
      />,
    );
    // 首屏骨架期间，summary 单元格内容被骨架替换
    expect(screen.queryByText('合计')).toBeNull();
    expect(screen.queryByText('100')).toBeNull();
  });

  it('does not enter skeleton state when useSkeleton has no loading state', () => {
    renderWithProvider(
      <TableExt
        columns={baseColumns}
        dataSource={[]}
        pagination={false}
        useSkeleton
        emptyDesc="暂无数据"
      />,
    );

    expect(screen.getByText('暂无数据')).toBeTruthy();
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

  it('renders grouped column headers and child columns', () => {
    const columns: ColumnsTypeExt<RowData>[] = [
      {
        title: 'Group',
        children: [
          { title: 'Name', dataIndex: 'name', key: 'name' },
          { title: 'Age', dataIndex: 'age', key: 'age' },
        ],
      },
    ];
    renderWithProvider(<TableExt columns={columns} dataSource={baseData} pagination={false} />);
    expect(screen.getByText('Group')).toBeTruthy();
    expect(screen.getByText('Name')).toBeTruthy();
    expect(screen.getByText('Age')).toBeTruthy();
    expect(screen.getByText('Alice')).toBeTruthy();
  });

  it('hidden column inside a group is not rendered', () => {
    const columns: ColumnsTypeExt<RowData>[] = [
      {
        title: 'Group',
        children: [
          { title: 'Name', dataIndex: 'name', key: 'name' },
          { title: 'Secret', dataIndex: 'secret', key: 'secret', hidden: true },
        ],
      },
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
});
