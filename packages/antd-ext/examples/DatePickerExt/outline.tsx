import { DatePickerExt, Space } from '@m-tools/antd-ext';

export default function App() {
  return (
    <Space orientation="vertical" size={16} style={{ width: 420 }}>
      <DatePickerExt outline label="日期" isRequired placeholder="请选择日期" />
      <DatePickerExt.RangePicker outline label="日期范围" />
      <DatePickerExt.MonthPicker outline label="月份" placeholder="请选择月份" />
      <DatePickerExt.TimePicker outline label="时间" placeholder="请选择时间" />
      <DatePickerExt outline label="禁用" disabled placeholder="请选择日期" />
    </Space>
  );
}
