import type { DatePickerProps as AntdDatePickerProps } from 'antd';
import { DatePicker } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import { DatePickerField, rangeOutlineInjectStyle, type OutlineProps } from './shared';
import type { PickerVariantProps, RangePickerProps } from './type';

export type DatePickerExtProps = Omit<AntdDatePickerProps, 'children'> &
  OutlineProps & { theme?: Theme };

export type RangePickerExtProps = Omit<RangePickerProps, 'children'> &
  OutlineProps & { theme?: Theme };

type PickerMode = NonNullable<AntdDatePickerProps['picker']>;
type VariantProps = PickerVariantProps & OutlineProps & { theme?: Theme };

export type QuarterPickerExtProps = VariantProps;
export type YearPickerExtProps = VariantProps;
export type MonthPickerExtProps = VariantProps;
export type WeekPickerExtProps = VariantProps;
export type TimePickerExtProps = VariantProps;

function DatePickerExtBase(props: DatePickerExtProps) {
  return (
    <DatePickerField<DatePickerExtProps>
      {...props}
      renderPicker={pickerProps => <DatePicker {...pickerProps} />}
    />
  );
}

function RangePickerExt(props: RangePickerExtProps) {
  return (
    <DatePickerField<RangePickerExtProps>
      {...props}
      outlineStyle={rangeOutlineInjectStyle}
      renderPicker={pickerProps => <DatePicker.RangePicker {...pickerProps} />}
    />
  );
}

function PickerVariantExt(props: VariantProps & { picker: PickerMode }) {
  const { picker, ...restProps } = props;

  return (
    <DatePickerField<VariantProps>
      {...restProps}
      renderPicker={pickerProps => <DatePicker {...pickerProps} picker={picker} />}
    />
  );
}

function QuarterPickerExt(props: QuarterPickerExtProps) {
  return <PickerVariantExt {...props} picker="quarter" />;
}

function YearPickerExt(props: YearPickerExtProps) {
  return <PickerVariantExt {...props} picker="year" />;
}

function MonthPickerExt(props: MonthPickerExtProps) {
  return <PickerVariantExt {...props} picker="month" />;
}

function WeekPickerExt(props: WeekPickerExtProps) {
  return <PickerVariantExt {...props} picker="week" />;
}

function TimePickerExt(props: TimePickerExtProps) {
  return <PickerVariantExt {...props} picker="time" />;
}

type DatePickerExtComponent = typeof DatePickerExtBase & {
  RangePicker: typeof RangePickerExt;
  QuarterPicker: typeof QuarterPickerExt;
  YearPicker: typeof YearPickerExt;
  MonthPicker: typeof MonthPickerExt;
  WeekPicker: typeof WeekPickerExt;
  TimePicker: typeof TimePickerExt;
};

const DatePickerExt: DatePickerExtComponent = Object.assign(DatePickerExtBase, {
  RangePicker: RangePickerExt,
  QuarterPicker: QuarterPickerExt,
  YearPicker: YearPickerExt,
  MonthPicker: MonthPickerExt,
  WeekPicker: WeekPickerExt,
  TimePicker: TimePickerExt,
});

export default DatePickerExt;
