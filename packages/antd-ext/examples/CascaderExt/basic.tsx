import { CascaderExt, Form } from '@m-tools/antd-ext';

const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [{ value: 'xihu', label: '西湖' }],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [
      {
        value: 'nanjing',
        label: '南京',
        children: [{ value: 'zhonghuamen', label: '中华门' }],
      },
    ],
  },
];

export default function App() {
  return (
    <Form layout="vertical">
      <Form.Item label="地区">
        <CascaderExt options={options} placeholder="请选择地区" />
      </Form.Item>
      <Form.Item label="空态">
        <CascaderExt options={[]} placeholder="暂无选项" />
      </Form.Item>
    </Form>
  );
}
