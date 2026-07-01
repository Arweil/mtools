import ButtonExt from './ButtonExt';
import CascaderExt from './CascaderExt';
import ConfigProviderExt from './ConfigProviderExt';
import type { Theme } from './ConfigProviderExt/context';
import DatePickerExt from './DatePickerExt';
import DrawerExt from './DrawerExt';
import FormItemExt from './FormItemExt';
import InputExt from './InputExt';
import LayoutExt from './LayoutExt';
import en_US from './locale/en_US';
import zh_CN from './locale/zh_CN';
import ModalExt from './ModalExt';
import notificationExt from './Notification';
import ProInputNumber from './ProInputNumber';
import RadioGroupExt from './RadioGroupExt';
import RangeNumberExt from './RangeNumberExt';
import SelectExt from './SelectExt';
import TableExt from './TableExt';
import TreeExt from './TreeExt';
import UploadExt from './UploadExt';

export * from 'antd';
export {
  ButtonExt,
  CascaderExt,
  ConfigProviderExt,
  DatePickerExt,
  DrawerExt,
  InputExt,
  TableExt,
  TreeExt,
  SelectExt,
  RangeNumberExt,
  LayoutExt,
  RadioGroupExt,
  FormItemExt,
  ProInputNumber,
  UploadExt,
  ModalExt,
  Theme,
  notificationExt,
};

export const locale = {
  zh_CN,
  en_US,
} as const;
