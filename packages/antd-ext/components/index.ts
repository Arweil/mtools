import en_US from './locale/en_US';
import zh_CN from './locale/zh_CN';

export * from 'antd';
export { default as ButtonExt } from './ButtonExt';
export type { ButtonExtProps } from './ButtonExt';
export { default as CascaderExt } from './CascaderExt';
export type { CascaderExtProps } from './CascaderExt';
export { default as ConfigProviderExt } from './ConfigProviderExt';
export type { ConfigProviderExtProps } from './ConfigProviderExt';
export type { Theme } from './ConfigProviderExt/context';
export { default as DatePickerExt } from './DatePickerExt';
export type {
  DatePickerExtProps,
  MonthPickerExtProps,
  QuarterPickerExtProps,
  RangePickerExtProps,
  TimePickerExtProps,
  WeekPickerExtProps,
  YearPickerExtProps,
} from './DatePickerExt';
export { default as DrawerExt } from './DrawerExt';
export type { DrawerExtProps } from './DrawerExt';
export { default as InputExt } from './InputExt';
export type { InputExtProps, PasswordExtProps, SearchExtProps, TextAreaExtProps } from './InputExt';
export { default as LayoutExt } from './LayoutExt';
export type {
  IBaseMenuInfo,
  LayoutExtProps,
  LayoutExtType,
  LayoutHistory,
  LayoutHistoryListener,
  LayoutLocation,
  LayoutProps,
  MenuType,
  NavigationMode,
  SelectInfo,
  Tabbar,
} from './LayoutExt/types';
export type { LocaleExt, PaginationLocaleExt } from './locale/interface';
export { default as ModalExt } from './ModalExt';
export type { HookAPIExt, ModalExtProps, ModalFuncPropsExt, ModalReturnType } from './ModalExt';
export { default as notificationExt } from './Notification';
export type {
  ArgsPropsExt,
  NotificationExtApi,
  NotificationExtInstance,
  NotificationType,
} from './Notification';
export { default as NumericInput } from './NumericInput';
export type { NumericInputProps } from './NumericInput';
export { default as RadioGroupExt } from './RadioGroupExt';
export type { RadioGroupExtProps } from './RadioGroupExt';
export { default as RangeNumberExt } from './RangeNumberExt';
export type {
  RangeNumberExtProps,
  RangeNumberInputProps,
  RangeNumberVal,
  RangeNumberVariant,
} from './RangeNumberExt';
export { default as SelectExt } from './SelectExt';
export type { DefaultOptionExtType, SelectExtProps, SelectItemWrapperProps } from './SelectExt';
export { default as TableExt } from './TableExt';
export type { ColumnGroupTypeExt, ColumnsTypeExt, ColumnTypeExt, TableExtProps } from './TableExt';
export type { ThemeColor } from './theme/type';
export { default as TreeExt } from './TreeExt';
export type { TreeDataNodeExt, TreeExtProps } from './TreeExt';
export { default as UploadExt } from './UploadExt';
export type { UploadExtProps } from './UploadExt';

export const locale = {
  zh_CN,
  en_US,
} as const;
