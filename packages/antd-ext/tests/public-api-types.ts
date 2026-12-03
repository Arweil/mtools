import type {
  ArgsPropsExt,
  ButtonExtProps,
  CascaderExtProps,
  ColumnGroupTypeExt,
  ColumnsTypeExt,
  ColumnTypeExt,
  ConfigProviderExtProps,
  DatePickerExtProps,
  DefaultOptionExtType,
  DrawerExtProps,
  HookAPIExt,
  IBaseMenuInfo,
  InputExtProps,
  LayoutExtProps,
  LayoutExtType,
  LayoutHistory,
  LayoutHistoryListener,
  LayoutLocation,
  LayoutProps,
  LocaleExt,
  MenuType,
  ModalExtProps,
  ModalFuncPropsExt,
  ModalReturnType,
  MonthPickerExtProps,
  NavigationMode,
  NotificationExtApi,
  NotificationExtInstance,
  NotificationType,
  NumericInputProps,
  PaginationLocaleExt,
  PasswordExtProps,
  QuarterPickerExtProps,
  RadioGroupExtProps,
  RangeNumberExtProps,
  RangeNumberInputProps,
  RangeNumberVal,
  RangeNumberVariant,
  RangePickerExtProps,
  SearchExtProps,
  SelectExtProps,
  SelectInfo,
  SelectItemWrapperProps,
  Tabbar,
  TableExtProps,
  TextAreaExtProps,
  Theme,
  ThemeColor,
  TimePickerExtProps,
  TreeDataNodeExt,
  TreeExtProps,
  UploadExtProps,
  WeekPickerExtProps,
  YearPickerExtProps,
} from '@m-tools/antd-ext';

type PublicApiTypes = [
  ArgsPropsExt,
  ButtonExtProps,
  CascaderExtProps,
  ColumnGroupTypeExt<Record<string, unknown>>,
  ColumnsTypeExt<Record<string, unknown>>,
  ColumnTypeExt<Record<string, unknown>>,
  ConfigProviderExtProps,
  DatePickerExtProps,
  DefaultOptionExtType,
  DrawerExtProps,
  HookAPIExt,
  IBaseMenuInfo,
  InputExtProps,
  LayoutExtProps,
  LayoutExtType,
  LayoutHistory,
  LayoutHistoryListener,
  LayoutLocation,
  LayoutProps,
  LocaleExt,
  MenuType,
  ModalExtProps,
  ModalFuncPropsExt,
  ModalReturnType,
  MonthPickerExtProps,
  NavigationMode,
  NumericInputProps,
  NotificationExtApi,
  NotificationExtInstance,
  NotificationType,
  PaginationLocaleExt,
  PasswordExtProps,
  QuarterPickerExtProps,
  RadioGroupExtProps,
  RangeNumberInputProps,
  RangeNumberExtProps,
  RangeNumberVal,
  RangeNumberVariant,
  RangePickerExtProps,
  SearchExtProps,
  SelectExtProps,
  SelectInfo,
  SelectItemWrapperProps,
  Tabbar,
  TableExtProps,
  TextAreaExtProps,
  Theme,
  ThemeColor,
  TimePickerExtProps,
  TreeDataNodeExt,
  TreeExtProps,
  UploadExtProps,
  WeekPickerExtProps,
  YearPickerExtProps,
];

// InputExt static types
type InputExtComponentType = import('@m-tools/antd-ext').InputExt;
type InputExtStaticProps = [
  Parameters<InputExtComponentType['Search']>[0],
  Parameters<InputExtComponentType['TextArea']>[0],
  Parameters<InputExtComponentType['Password']>[0],
];

// DatePickerExt static types
type DatePickerExtComponentType = import('@m-tools/antd-ext').DatePickerExt;
type DatePickerExtStaticProps = [
  Parameters<DatePickerExtComponentType['RangePicker']>[0],
  Parameters<DatePickerExtComponentType['QuarterPicker']>[0],
  Parameters<DatePickerExtComponentType['YearPicker']>[0],
  Parameters<DatePickerExtComponentType['MonthPicker']>[0],
  Parameters<DatePickerExtComponentType['WeekPicker']>[0],
  Parameters<DatePickerExtComponentType['TimePicker']>[0],
];

export type { PublicApiTypes, DatePickerExtStaticProps, InputExtStaticProps };

const validRangeNumberProps: RangeNumberExtProps = {
  beforeInputNumberProps: {
    min: 0,
    max: 100,
    precision: 2,
  },
};

const validRangeNumberInputProps: RangeNumberInputProps = {
  controls: false,
};

const validDrawerExtProps: DrawerExtProps = {
  size: 420,
  width: 420,
  onClose: () => {},
  headerStyle: { padding: 0 },
  styles: {
    body: { padding: 0 },
  },
};

const validInputSearchProps: SearchExtProps = {
  outline: true,
  label: 'Search',
  isRequired: true,
};

const validInputTextAreaProps: TextAreaExtProps = {
  outline: true,
  label: 'TextArea',
};

const validInputPasswordProps: PasswordExtProps = {
  outline: true,
  label: 'Password',
};

// @ts-expect-error RangeNumberExt owns child input values through the outer value prop.
const invalidRangeNumberInputValue: RangeNumberInputProps = { value: 1 };

const invalidRangeNumberChildChange: RangeNumberExtProps = {
  beforeInputNumberProps: {
    // @ts-expect-error RangeNumberExt owns child input changes through the outer onChange prop.
    onChange: () => {},
  },
};

void validRangeNumberProps;
void validRangeNumberInputProps;
void validDrawerExtProps;
void validInputSearchProps;
void validInputTextAreaProps;
void validInputPasswordProps;
void invalidRangeNumberInputValue;
void invalidRangeNumberChildChange;
