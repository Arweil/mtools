import type { ColumnsTypeExt } from '@m-tools/antd-ext';
import { ConfigProviderExt, locale, TableExt } from '@m-tools/antd-ext';

interface Row {
  key: string;
  name: string;
  desc: string;
}

const columns: ColumnsTypeExt<Row>[] = [
  { title: '姓名', dataIndex: 'name', key: 'name', width: 120 },
  { title: '描述', dataIndex: 'desc', key: 'desc' },
];

const longDesc =
  '这是一段较长的描述文本，用于演示单元格多行省略与 tooltip 的效果：超出指定行数后以省略号显示，hover 时展示全部内容。'.repeat(
    8,
  );

const data: Row[] = [
  { key: '1', name: '张三', desc: longDesc },
  {
    key: '2',
    name: '李四',
    desc: '另一段同样较长的描述文本，验证多行省略在每一行单元格中都能正常生效，并在 hover 时通过 tooltip 显示完整内容，而不是撑开行高影响表格整体布局。'.repeat(
      4,
    ),
  },
];

export default function App() {
  return (
    <ConfigProviderExt locale={locale.zh_CN}>
      <TableExt columns={columns} dataSource={data} cellEllipsisRows={2} pagination={false} />
    </ConfigProviderExt>
  );
}
