import { DatePickerExt, Space } from '@m-tools/antd-ext';

export default function App() {
  return (
    <Space wrap>
      <DatePickerExt.YearPicker placeholder="选择年份" />
      <DatePickerExt.QuarterPicker placeholder="选择季度" />
      <DatePickerExt.MonthPicker placeholder="选择月份" />
      <DatePickerExt.WeekPicker placeholder="选择周" />
      <DatePickerExt.TimePicker placeholder="选择时间" />
    </Space>
  );
}
