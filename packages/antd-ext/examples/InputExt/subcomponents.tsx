import { InputExt, Space } from '@m-tools/antd-ext';

export default function App() {
  return (
    <Space orientation="vertical" size={16} style={{ width: 420 }}>
      <InputExt placeholder="请输入文本" />
      <InputExt.Search placeholder="请输入搜索内容" />
      <InputExt.Password placeholder="请输入密码" />
      <InputExt.TextArea placeholder="请输入多行文本" rows={3} />
      <Space.Compact style={{ width: '100%' }}>
        <InputExt placeholder="before" />
        <InputExt placeholder="after" />
      </Space.Compact>
    </Space>
  );
}
