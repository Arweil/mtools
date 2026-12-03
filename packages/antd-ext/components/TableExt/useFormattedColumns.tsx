import { Typography } from 'antd';
import type { TooltipProps } from 'antd/es/tooltip';
import { useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import { mergeSemanticStyles } from '../utils';
import { SkeletonItem } from './SkeletonItem';
import type { ColumnGroupTypeExt, ColumnsTypeExt } from './type';
import { forEachTree } from './utils';

type TooltipStyles = NonNullable<TooltipProps['styles']>;

interface UseFormattedColumnsOptions<RecordType extends object> {
  columns: ColumnsTypeExt<RecordType>[] | undefined;
  fetching: boolean;
  cellEllipsisRows: number;
  tdTooltip: TooltipProps | undefined;
  theme?: Theme;
  tokenExt: Partial<ThemeColor>;
}

/**
 * 包裹列的默认 render：首屏骨架出 SkeletonItem、空值出 '-'、否则多行省略 tooltip。
 * tdTooltip 的主题化配置也在此内部计算（只被列渲染消费）。
 */
export function useFormattedColumns<RecordType extends object>(
  options: UseFormattedColumnsOptions<RecordType>,
) {
  const { columns, fetching, cellEllipsisRows, tdTooltip, theme, tokenExt } = options;

  const tooltip = useMemo<TooltipProps>(() => {
    const defaultTooltipStyles: TooltipStyles = {
      root: { maxWidth: 280 },
      container: { color: tokenExt.colorBlackL1 },
    };
    if (!theme) return tdTooltip ?? {};
    return {
      color: tokenExt.colorWhite,
      ...tdTooltip,
      styles: mergeSemanticStyles(defaultTooltipStyles, tdTooltip?.styles),
    };
  }, [theme, tokenExt, tdTooltip]);

  return useMemo(() => {
    if (!columns || columns.length === 0) return columns;
    const cols: ColumnsTypeExt<RecordType>[] = [];
    columns.forEach((item: ColumnsTypeExt<RecordType>) => {
      const c = forEachTree(item as ColumnGroupTypeExt<RecordType>, i => {
        const { useDefaultRender = true, render } = i;
        i.title = fetching ? <SkeletonItem /> : i.title;
        i.render = useDefaultRender
          ? (value, record, index) => {
              if (fetching) return <SkeletonItem />;
              if (render) return render(value, record, index);
              if (value === undefined || value === null || value === '') return '-';
              return (
                <Typography.Paragraph
                  style={{ marginBottom: 0 }}
                  ellipsis={{
                    rows: cellEllipsisRows,
                    expandable: false,
                    tooltip: { title: value, ...tooltip },
                  }}
                >
                  {value}
                </Typography.Paragraph>
              );
            }
          : render;
      });
      if (c) cols.push(c);
    });
    return cols;
  }, [cellEllipsisRows, columns, fetching, tooltip]);
}
