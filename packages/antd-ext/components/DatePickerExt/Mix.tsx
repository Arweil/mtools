import type { DatePickerProps } from 'antd';
import { ConfigProvider, DatePicker } from 'antd';
import { useContext } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { AntdExtGlobalContext } from '../ConfigProviderExt/context';
import { useMapTheme } from '../utils';
import type { DatePickerOutLineExtProps } from './DatePickerOutLineExt';
import DatePickerOutLineExt from './DatePickerOutLineExt';
import type { RangePickerOutLineExtProps } from './RangePickerOutLineExt';
import RangePickerOutLineExt from './RangePickerOutLineExt';
import type {
  MonthPickerProps,
  QuarterPicker,
  RangePickerProps,
  TimePicker,
  WeekPicker,
  YearPicker,
} from './type';
import useStyles from './useStyles';

export type MixinHOCProps = Omit<DatePickerProps | RangePickerProps | QuarterPicker, 'children'> & {
  theme?: Theme;
  popupClassName?: string | undefined;
  className?: string;
  children: (classes: string, popupClassName: string | undefined) => JSX.Element;
};

export function MixHOC(props: MixinHOCProps) {
  const { className, theme, popupClassName, children } = props;
  const { themeExt } = useContext(AntdExtGlobalContext);
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme ?? themeExt, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      {children(cx(styles.root, className), cx(styles.popup, popupClassName))}
    </ConfigProvider>
  );
}

export type MixinDatePickerExtProps = Omit<DatePickerProps, 'children'> & {
  theme?: Theme;
};

export default function MixinDatePicker(props: MixinDatePickerExtProps) {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => (
        <DatePicker
          style={{ width: '100%' }}
          {...props}
          className={classes}
          popupClassName={_popupClassName}
        />
      )}
    </MixHOC>
  );
}

export type MixinRangePickerExtProps = Omit<RangePickerProps, 'children'> & {
  theme?: Theme;
};

MixinDatePicker.RangePicker = (props: MixinRangePickerExtProps) => {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => (
        <DatePicker.RangePicker
          style={{ width: '100%' }}
          {...props}
          className={classes}
          popupClassName={_popupClassName}
        />
      )}
    </MixHOC>
  );
};

export type MixinQuarterPickerExtProps = Omit<QuarterPicker, 'children'> & {
  theme?: Theme;
};

MixinDatePicker.QuarterPicker = (props: MixinQuarterPickerExtProps) => {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => (
        <DatePicker.QuarterPicker
          style={{ width: '100%' }}
          {...props}
          className={classes}
          popupClassName={_popupClassName}
        />
      )}
    </MixHOC>
  );
};

export type MixinYearPickerExtProps = Omit<YearPicker, 'children'> & {
  theme?: Theme;
};

MixinDatePicker.YearPicker = (props: MixinYearPickerExtProps) => {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => (
        <DatePicker.YearPicker
          style={{ width: '100%' }}
          {...props}
          className={classes}
          popupClassName={_popupClassName}
        />
      )}
    </MixHOC>
  );
};

export type MixinMonthPickerExtProps = Omit<MonthPickerProps, 'children'> & {
  theme?: Theme;
};

MixinDatePicker.MonthPicker = (props: MixinMonthPickerExtProps) => {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => (
        <DatePicker.MonthPicker
          style={{ width: '100%' }}
          {...props}
          className={classes}
          popupClassName={_popupClassName}
        />
      )}
    </MixHOC>
  );
};

export type MixinWeekPickerExtProps = Omit<WeekPicker, 'children'> & {
  theme?: Theme;
};

MixinDatePicker.WeekPicker = (props: MixinWeekPickerExtProps) => {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => (
        <DatePicker.WeekPicker
          style={{ width: '100%' }}
          {...props}
          className={classes}
          popupClassName={_popupClassName}
        />
      )}
    </MixHOC>
  );
};

export type MixinTimePickerExtProps = Omit<TimePicker, 'children'> & {
  theme?: Theme;
};

MixinDatePicker.TimePicker = (props: MixinTimePickerExtProps) => {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => (
        <DatePicker.TimePicker
          style={{ width: '100%' }}
          {...props}
          className={classes}
          popupClassName={_popupClassName}
        />
      )}
    </MixHOC>
  );
};

export type MixinDatePickerOutLineExtProps = Omit<DatePickerOutLineExtProps, 'children'> & {
  theme?: Theme;
};

export function MixinDatePickerOutLine(props: MixinDatePickerOutLineExtProps) {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => {
        return (
          <DatePickerOutLineExt {...props} className={classes} popupClassName={_popupClassName} />
        );
      }}
    </MixHOC>
  );
}

export type MixinRangePickerOutLineExtProps = Omit<RangePickerOutLineExtProps, 'children'> & {
  theme?: Theme;
};

export function MixinRangePickerOutLine(props: MixinRangePickerOutLineExtProps) {
  return (
    <MixHOC {...props}>
      {(classes, _popupClassName) => {
        return (
          <RangePickerOutLineExt {...props} className={classes} popupClassName={_popupClassName} />
        );
      }}
    </MixHOC>
  );
}
