import type { ColumnsTypeExt } from '@m-tools/antd-ext';
import { Button, ConfigProviderExt, locale, TableExt } from '@m-tools/antd-ext';
import { useEffect, useState } from 'react';

interface Row {
  key: string;
  name: string;
  amount: number;
}

const columns: ColumnsTypeExt<Row>[] = [
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '金额', dataIndex: 'amount', key: 'amount' },
];

const mockRows: Row[] = [
  { key: '1', name: '张三', amount: 100 },
  { key: '2', name: '李四', amount: 200 },
  { key: '3', name: '王五', amount: 300 },
];

function fetchData(): Promise<Row[]> {
  return new Promise(resolve => {
    setTimeout(() => resolve(mockRows), 1500);
  });
}

export default function App() {
  const [data, setData] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    (async () => {
      const res = await fetchData();
      if (active) {
        setData(res);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const reload = () => {
    setData([]);
    setLoading(true);
    setReloadKey(k => k + 1);
  };

  return (
    <ConfigProviderExt locale={locale.zh_CN}>
      <Button onClick={reload} style={{ marginBottom: 16 }}>
        重新加载
      </Button>
      <TableExt
        key={reloadKey}
        columns={columns}
        dataSource={data}
        useSkeleton
        loading={loading}
        pagination={{ pageSizeOptions: [3, 5, 10] }}
        summary={currentData => (
          <TableExt.Summary.Row>
            <TableExt.Summary.Cell index={0} colSpan={2}>
              合计：{currentData.reduce((sum, r) => sum + (r.amount ?? 0), 0)} 元
            </TableExt.Summary.Cell>
          </TableExt.Summary.Row>
        )}
      />
    </ConfigProviderExt>
  );
}
