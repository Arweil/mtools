import type { DatePickerProps } from 'antd';
import { ConfigProvider, DatePicker } from 'antd';
import { useContext } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { AntdExtGlobalContext } from '../ConfigProviderExt/context';
import OutLineWrapper from '../OutLineWrapper';
import { css } from '../utils/emotion';
import { useMapTheme } from '../utils';
import type {
  MonthPickerProps,
  QuarterPicker,
  RangePickerProps,
  TimePicker,
  WeekPicker,
  YearPicker,
} from './type';
import useStyles from './useStyles';

export interface OutlineProps {
  outline?: boolean;
  label?: string;
  isRequired?: boolean;
}

const outlineInjectStyle = (prefixCls: string) => css`
  padding: 0 13px;

  .${prefixCls}-picker {
    padding: 4px 0;
    width: 100%;
    border: 0px;
  }
  .${prefixCls}-picker-affix-wrapper {
    padding: 4px 0;
  }
`;

const rangeOutlineInjectStyle = (prefixCls: string) => css`
  padding: 0 13px;

  .${prefixCls}-picker {
    width: 100%;
    padding: 4px 0;
    border: 0px;
  }

  .${prefixCls}-picker-affix-wrapper {
    padding: 4px 0;
  }

  .${prefixCls}-picker-range {
    .${prefixCls}-picker-active-bar {
      margin-inline-start: 0;
    }

    .${prefixCls}-picker-clear {
      inset-inline-end: 0px;
    }
  }
`;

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

export type DatePickerExtProps = Omit<DatePickerProps, 'children'> & OutlineProps & { theme?: Theme };

export default function DatePickerExt(props: DatePickerExtProps) {
  const { outline, label, isRequired, theme, className, popupClassName, disabled, ...restProps } =
    props;
  const { themeExt } = useContext(AntdExtGlobalContext);
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme ?? themeExt, tokenExt });

  if (outline) {
    return (
      <ConfigProvider theme={themeConfig}>
        <OutLineWrapper
          label={label}
          injectStyle={outlineInjectStyle}
          disabled={disabled}
          isRequired={isRequired ?? restProps['aria-required'] === 'true'}
          className={className}
        >
          <DatePicker
            style={{ width: '100%' }}
            {...restProps}
            disabled={disabled}
            variant="borderless"
            popupClassName={cx(styles.popup, popupClassName)}
          />
        </OutLineWrapper>
      </ConfigProvider>
    );
  }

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

export type RangePickerExtProps = Omit<RangePickerProps, 'children'> & OutlineProps & { theme?: Theme };

DatePickerExt.RangePicker = (props: RangePickerExtProps) => {
  const { outline, label, isRequired, theme, className, popupClassName, disabled, ...restProps } =
    props;
  const { themeExt } = useContext(AntdExtGlobalContext);
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme ?? themeExt, tokenExt });

  if (outline) {
    return (
      <ConfigProvider theme={themeConfig}>
        <OutLineWrapper
          label={label}
          injectStyle={rangeOutlineInjectStyle}
          disabled={disabled}
          isRequired={isRequired ?? restProps['aria-required'] === 'true'}
          className={className}
        >
          <DatePicker.RangePicker
            style={{ width: '100%' }}
            {...restProps}
            disabled={disabled}
            variant="borderless"
            popupClassName={cx(styles.popup, popupClassName)}
          />
        </OutLineWrapper>
      </ConfigProvider>
    );
  }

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

export type QuarterPickerExtProps = Omit<QuarterPicker, 'children'> & { theme?: Theme };

DatePickerExt.QuarterPicker = (props: QuarterPickerExtProps) => {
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

export type YearPickerExtProps = Omit<YearPicker, 'children'> & { theme?: Theme };

DatePickerExt.YearPicker = (props: YearPickerExtProps) => {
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

export type MonthPickerExtProps = Omit<MonthPickerProps, 'children'> & { theme?: Theme };

DatePickerExt.MonthPicker = (props: MonthPickerExtProps) => {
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

export type WeekPickerExtProps = Omit<WeekPicker, 'children'> & { theme?: Theme };

DatePickerExt.WeekPicker = (props: WeekPickerExtProps) => {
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

export type TimePickerExtProps = Omit<TimePicker, 'children'> & { theme?: Theme };

DatePickerExt.TimePicker = (props: TimePickerExtProps) => {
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
