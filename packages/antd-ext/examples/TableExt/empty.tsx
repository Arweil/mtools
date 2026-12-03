import type { ColumnsTypeExt } from '@m-tools/antd-ext';
import { ConfigProviderExt, locale, TableExt } from '@m-tools/antd-ext';

interface Row {
  key: string;
  name: string;
  age: number;
}

const columns: ColumnsTypeExt<Row>[] = [
  { title: '姓名', dataIndex: 'name', key: 'name' },
  { title: '年龄', dataIndex: 'age', key: 'age' },
];

export default function App() {
  return (
    <ConfigProviderExt locale={locale.zh_CN}>
      <TableExt
        columns={columns}
        dataSource={[]}
        useEmpty
        emptyDesc="暂无数据"
        pagination={false}
      />
    </ConfigProviderExt>
  );
}
