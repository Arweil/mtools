import type { TooltipProps } from 'antd';
import { ConfigProvider, Table } from 'antd';
import { useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import type { TableExtProps } from './TableExt';
import TableExt, { SkeletonItem } from './TableExt';
import useStyles from './useStyles';

const { Summary } = Table;

export interface TableExtMixinProps extends TableExtProps {
  theme?: Theme;
}

export default function Mixin(props: TableExtMixinProps) {
  const { className, theme: customTheme, rowSelection, tdTooltip, ...restProps } = props;
  const { themeConfig, tokenExt, theme } = useMapTheme({ theme: customTheme });
  const { styles, cx } = useStyles({ theme, tokenExt });

  // tooltip 默认样式
  const toolTipStyle: TooltipProps = useMemo(() => {
    const { styles: tdStyles, ...restTooltipProps } = tdTooltip || {};
    // antd v6: Tooltip styles keys are root / container / arrow (body → container)
    const baseStyles = typeof tdStyles === 'function' ? {} : tdStyles ?? {};
    return {
      hermes: {
        color: tokenExt.colorWhite,
        styles: {
          root: { maxWidth: 280, ...baseStyles?.root },
          container: { color: tokenExt.colorBlackL1, ...baseStyles?.container },
        },
        ...restTooltipProps,
      } as TooltipProps,
      zeus: {
        color: tokenExt.colorWhite,
        styles: {
          root: { maxWidth: 280, ...baseStyles?.root },
          container: { color: tokenExt.colorBlackL1, ...baseStyles?.container },
        },
        ...restTooltipProps,
      } as TooltipProps,
      default: tdTooltip,
    }[theme];
  }, [theme, tokenExt, tdTooltip]);

  // rowSelection 默认样式
  const rowSelectionStyle = useMemo(
    () =>
      ({
        hermes: {
          columnWidth: 48,
        },
        zeus: {
          columnWidth: 48,
        },
        default: {},
      }[theme]),
    [theme],
  );

  return (
    <ConfigProvider theme={themeConfig}>
      <TableExt
        tdTooltip={toolTipStyle}
        rowSelection={
          rowSelection
            ? {
                ...rowSelectionStyle,
                ...rowSelection,
              }
            : undefined
        }
        {...restProps}
        className={cx(styles.root, className)}
      />
    </ConfigProvider>
  );
}

Mixin.Summary = Summary;

Mixin.SkeletonItem = SkeletonItem;
