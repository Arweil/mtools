import type { ColumnsTypeExt } from '@m-tools/antd-ext';
import { ConfigProviderExt, locale, Radio, TableExt } from '@m-tools/antd-ext';
import { useState } from 'react';

interface Row {
  key: string;
  name: string;
  age: number;
  address: string;
}

const columns: ColumnsTypeExt<Row>[] = [
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '年龄', dataIndex: 'age', key: 'age' },
  { title: '地址', dataIndex: 'address', key: 'address' },
];

function makeData(count: number): Row[] {
  return Array.from({ length: count }, (_, i) => ({
    key: String(i + 1),
    name: `用户${i + 1}`,
    age: 20 + i,
    address: `北京市朝阳区第 ${i + 1} 号`,
  }));
}

export default function App() {
  const [count, setCount] = useState(25);

  return (
    <ConfigProviderExt locale={locale.zh_CN}>
      <Radio.Group
        optionType="button"
        buttonStyle="solid"
        value={count}
        onChange={e => setCount(e.target.value as number)}
        style={{ marginBottom: 16 }}
      >
        <Radio.Button value={5}>5 条（隐藏分页器）</Radio.Button>
        <Radio.Button value={25}>25 条（显示分页器）</Radio.Button>
      </Radio.Group>
      <TableExt columns={columns} dataSource={makeData(count)} />
    </ConfigProviderExt>
  );
}
