import type { ColumnsTypeExt } from '@m-tools/antd-ext';
import { Button, ConfigProviderExt, locale, TableExt } from '@m-tools/antd-ext';
import { useEffect, useState } from 'react';

interface Row {
  key: string;
  name: string;
  age: number;
}

const columns: ColumnsTypeExt<Row>[] = [
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '年龄', dataIndex: 'age', key: 'age' },
];

function fetchData(): Promise<Row[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(
        Array.from({ length: 5 }, (_, i) => ({
          key: String(i + 1),
          name: `用户${i + 1}`,
          age: 20 + i,
        })),
      );
    }, 1500);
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
        pagination={false}
      />
    </ConfigProviderExt>
  );
}
