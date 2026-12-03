import type { DatePickerProps as AntdDatePickerProps } from 'antd';
import type { RangePickerProps as AntdRangePickerProps } from 'antd/es/date-picker';

export type DatePickerProps = AntdDatePickerProps;
export type RangePickerProps = AntdRangePickerProps;
export type PickerVariantProps = Omit<AntdDatePickerProps, 'children' | 'picker'>;
