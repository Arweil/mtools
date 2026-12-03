import type { ColumnsTypeExt, Theme } from '@m-tools/antd-ext';
import { ConfigProviderExt, locale, Radio, TableExt } from '@m-tools/antd-ext';
import { useState } from 'react';

type ThemeOption = Theme | 'none';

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

const data: Row[] = Array.from({ length: 5 }, (_, i) => ({
  key: String(i + 1),
  name: `用户${i + 1}`,
  age: 20 + i,
  address: `北京市朝阳区第 ${i + 1} 号`,
}));

export default function App() {
  const [themeOpt, setThemeOpt] = useState<ThemeOption>('hermes');
  const themeExt = themeOpt === 'none' ? undefined : themeOpt;

  return (
    <ConfigProviderExt locale={locale.zh_CN} themeExt={themeExt}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Radio.Group
          optionType="button"
          buttonStyle="solid"
          value={themeOpt}
          onChange={e => setThemeOpt(e.target.value as ThemeOption)}
        >
          <Radio.Button value="none">无主题</Radio.Button>
          <Radio.Button value="hermes">hermes</Radio.Button>
          <Radio.Button value="zeus">zeus</Radio.Button>
        </Radio.Group>
        <TableExt columns={columns} dataSource={data} pagination={false} />
      </div>
    </ConfigProviderExt>
  );
}
