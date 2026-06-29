import type { TooltipProps } from 'antd';
import { ConfigProvider } from 'antd';
import { useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import useTokenExt from '../utils/useTokenExt';
import type { SelectExtProps } from './SelectExt';
import SelectExt from './SelectExt';
import type { SelectOutLineExtProps } from './SelectOutLineExt';
import SelectOutLineExt from './SelectOutLineExt';
import useStyles from './useStyles';

export function useSelectTooltipStyle(data: { theme?: Theme; tooltip?: TooltipProps }) {
  const { theme, tooltip } = data;
  const tokenExt = useTokenExt(theme);

  // tooltip 默认样式
  const tooltipStyle = useMemo(
    () =>
      ({
        hermes: {
          color: tokenExt.colorWhite,
          overlayStyle: { maxWidth: 280 },
          overlayInnerStyle: { color: tokenExt.colorBlackL1 },
          ...tooltip,
        },
        zeus: {
          color: tokenExt.colorWhite,
          overlayStyle: { maxWidth: 280 },
          overlayInnerStyle: { color: tokenExt.colorBlackL1 },
          ...tooltip,
        },
        default: {},
      }[theme]),
    [theme, tooltip, tokenExt],
  );

  return tooltipStyle;
}

export interface SelectExtMixinProps extends SelectExtProps {
  theme?: Theme;
}

export function MixinSelectExt(props: SelectExtMixinProps) {
  const { className, theme, tooltip, popupClassName, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  const tooltipStyle = useSelectTooltipStyle({
    theme: finTheme,
    tooltip,
  });

  return (
    <ConfigProvider theme={themeConfig}>
      <SelectExt
        tooltip={tooltipStyle}
        {...restProps}
        popupClassName={cx(styles.popup, popupClassName)}
        className={className}
        multipleCheckbox={finTheme === 'hermes'}
      />
    </ConfigProvider>
  );
}

export interface MixinSelectOutLineExtProps extends SelectOutLineExtProps {
  theme?: Theme;
}

export function MixinSelectOutLineExt(props: MixinSelectOutLineExtProps) {
  const { className, theme, tooltip, popupClassName, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });

  const tooltipStyle = useSelectTooltipStyle({
    theme: finTheme,
    tooltip,
  });

  return (
    <ConfigProvider theme={themeConfig}>
      <SelectOutLineExt
        tooltip={tooltipStyle}
        {...restProps}
        popupClassName={cx(styles.popup, popupClassName)}
        className={className}
        multipleCheckbox={finTheme === 'hermes'}
      />
    </ConfigProvider>
  );
}
