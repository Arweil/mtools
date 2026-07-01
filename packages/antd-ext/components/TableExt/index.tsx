import { ConfigProvider, Empty, Skeleton, Table, Typography } from 'antd';
import { createStyles } from 'antd-style';
import { useLocale } from 'antd/es/locale';
import type { ColumnType, TablePaginationConfig, TableProps } from 'antd/es/table';
import type { TooltipProps } from 'antd/es/tooltip';
import type { SpinProps } from 'antd/lib/spin';
import classNames from 'classnames';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import type { PaginationLocaleExt } from '../locale/interface';
import useMapTheme from '../utils/useMapTheme';
import { usePrefixCls } from '../utils';
import { debounce } from '../utils/useDebounceFn';
import useStyles from './useStyles';
import TypographyRowOne from './TypographyRowOne';

const { Summary } = Table;

const useEmptyStyles = createStyles(({ token, css }) => ({
  empty: css`
    color: ${token.colorTextDisabled};
    border-top: 1px solid ${token.colorBorder};
    border-bottom: 1px solid ${token.colorBorder};
    text-align: center;
    padding: 30px 0;
    background-color: ${token.colorBgContainer};
  `,
}));

export interface ColumnTypeExt<RecordType> extends ColumnType<RecordType> {
  useDefaultRender?: boolean;
  hidden?: boolean;
  enums?: Record<string | number, string | number>;
}

export interface ColumnGroupTypeExt<RecordType>
  extends Omit<ColumnTypeExt<RecordType>, 'dataIndex'> {
  children?: ColumnsTypeExt<RecordType>[];
}

export type ColumnsTypeExt<RecordType> = ColumnGroupTypeExt<RecordType> | ColumnTypeExt<RecordType>;

export interface TableExtProps<RecordType extends { $$mock?: boolean } = any>
  extends Omit<TableProps<RecordType>, 'columns'> {
  columns?: ColumnsTypeExt<RecordType>[];
  tdTooltip?: TooltipProps;
  emptyDesc?: string;
  useSkeleton?: boolean;
  useEmpty?: boolean;
  cellEllipsisRows?: number;
  theme?: Theme;
  /**
   * 带 loading 状态的 summary，替代原先扩展的 summary 签名。
   * 原生 summary prop 已恢复为 antd 标准签名（只接受 data）。
   */
  summaryWithLoading?: (data: readonly RecordType[], fetching: boolean) => React.ReactNode;
}

export interface OperateBtnGroupProps {
  children?: React.ReactNode;
}

function isSpinObj(param: any): param is SpinProps {
  return Object.prototype.toString.call(param) === '[object Object]';
}

function isBool(param: any): param is boolean {
  return Object.prototype.toString.call(param) === '[object Boolean]';
}

function forEachTree<T>(
  tree: ColumnGroupTypeExt<T>,
  callback: (treeNode: ColumnGroupTypeExt<T>) => void,
) {
  if (tree === null) {
    return;
  }
  const copyTree = { ...tree };
  callback(copyTree);
  if (copyTree.children && copyTree.children.length > 0) {
    const cols = [];
    copyTree.children.forEach(item => {
      const { hidden = false } = item;
      if (!hidden) {
        cols.push(forEachTree(item as ColumnGroupTypeExt<T>, callback));
      }
    });
    copyTree.children = cols;
  }
  return copyTree;
}

export function SkeletonItem() {
  return <Skeleton.Input block style={{ minWidth: 'initial', height: 22 }} />;
}

export default function TableExt<RecordType extends { $$mock?: boolean } = any>(
  props: TableExtProps<RecordType>,
) {
  const [localTable] = useLocale('Table');
  const [localPagination] = useLocale('Pagination');

  const {
    columns,
    dataSource,
    tdTooltip: tdTooltipProp,
    emptyDesc,
    loading,
    useSkeleton = false,
    useEmpty = false,
    pagination: _pagination,
    rowSelection: rowSelectionProp,
    summaryWithLoading,
    cellEllipsisRows = 1,
    className,
    theme: customThemeProp,
    ...restProps
  } = props;

  const { token, prefixCls, mtPrefixCls } = usePrefixCls();
  const { styles: emptyStyles } = useEmptyStyles();
  const { themeConfig, tokenExt, theme } = useMapTheme({ theme: customThemeProp });
  const { styles, cx } = useStyles({ theme, tokenExt });

  // tooltip 默认样式
  const tdTooltip: TooltipProps = useMemo(() => {
    const { styles: tdStyles, ...restTooltipProps } = tdTooltipProp || {};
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
      default: tdTooltipProp,
    }[theme];
  }, [theme, tokenExt, tdTooltipProp]);

  // rowSelection 默认样式
  const rowSelection = useMemo(
    () =>
      rowSelectionProp
        ? {
            ...({
              hermes: { columnWidth: 48 },
              zeus: { columnWidth: 48 },
              default: {},
            }[theme]),
            ...rowSelectionProp,
          }
        : undefined,
    [theme, rowSelectionProp],
  );

  const isFirstTimeRendered = useRef(false);
  const cacheLoadingState = useRef<boolean | undefined>(undefined);
  const [fetching, setFetching] = useState(useSkeleton);

  const pagination = useMemo(() => {
    if (_pagination && _pagination.onChange) {
      return { ..._pagination, onChange: debounce(_pagination.onChange, 300) };
    }
    return _pagination;
  }, [_pagination]);

  const curLoadingState = useMemo(() => {
    if (isSpinObj(loading) && loading.spinning !== undefined) return loading.spinning;
    if (isBool(loading)) return loading;
    return undefined;
  }, [loading]);

  const hasLoadedData = useMemo(() => {
    if (!curLoadingState && cacheLoadingState.current) return true;
    cacheLoadingState.current = curLoadingState;
    return false;
  }, [curLoadingState]);

  const finDataSource = useMemo(() => {
    if (
      useSkeleton &&
      !(dataSource && dataSource.length > 0) &&
      !isFirstTimeRendered.current &&
      !hasLoadedData
    ) {
      const firstPageMax =
        (pagination && pagination.pageSizeOptions && Number(pagination.pageSizeOptions[0])) || 10;
      return new Array(firstPageMax || 10).fill({ $$mock: true });
    }
    return dataSource;
  }, [dataSource, hasLoadedData, pagination, useSkeleton]);

  const hasData = useMemo(() => {
    if (!dataSource || dataSource.length === 0) return false;
    if (dataSource.some(item => item.$$mock)) return false;
    return true;
  }, [dataSource]);

  useEffect(() => {
    if (!useSkeleton || curLoadingState === undefined || isFirstTimeRendered.current) return;
    if (curLoadingState && !hasData) setFetching(true);
    if (hasLoadedData) {
      isFirstTimeRendered.current = true;
      setFetching(false);
    }
  }, [curLoadingState, hasData, hasLoadedData, useSkeleton]);

  const formattedCols = useMemo(() => {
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
              return cellEllipsisRows === 1 ? (
                <TypographyRowOne tooltipProps={tdTooltip}>{value}</TypographyRowOne>
              ) : (
                <Typography.Paragraph
                  style={{ marginBottom: 0 }}
                  ellipsis={{
                    rows: cellEllipsisRows,
                    expandable: false,
                    tooltip: { children: value, ...tdTooltip },
                  }}
                >
                  {value}
                </Typography.Paragraph>
              );
            }
          : render;
      });
      cols.push(c);
    });
    return cols;
  }, [cellEllipsisRows, columns, fetching, tdTooltip]);

  const EmptyText = useMemo(
    () => (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={emptyDesc || (localTable.emptyText as string)}
      />
    ),
    [emptyDesc, localTable.emptyText],
  );

  const pager: TablePaginationConfig | false | undefined = useMemo(() => {
    if (!hasData) return { position: ['none', 'none'] as any[] };
    if (pagination === false) return false;
    const total = (pagination && pagination.total) || (finDataSource && finDataSource.length) || 0;
    const firstPageMax =
      (pagination && pagination.pageSizeOptions && Number(pagination.pageSizeOptions[0])) ||
      (pagination && pagination.pageSize) ||
      10;
    if (total > firstPageMax) {
      return {
        showQuickJumper: true,
        showSizeChanger: true,
        pageSizeOptions: [10, 20, 50, 100],
        showTotal: (totalCount: number) => {
          const template =
            (localPagination as PaginationLocaleExt).showTotalTemplate || '共${total}条数据';
          return template.replace('${total}', totalCount.toString());
        },
        ...pagination,
      };
    }
    return false;
  }, [pagination, finDataSource, hasData, localPagination]);

  const tableEl = (finDataSource && finDataSource.length > 0) || (!useSkeleton && !useEmpty) ? (
    <Table
      loading={fetching ? undefined : loading}
      columns={formattedCols}
      dataSource={finDataSource}
      locale={{ emptyText: EmptyText }}
      pagination={pager}
      rowSelection={
        fetching && rowSelection
          ? { renderCell: SkeletonItem, columnTitle: <SkeletonItem />, ...rowSelection }
          : rowSelection
      }
      summary={summaryWithLoading ? currentData => summaryWithLoading(currentData, fetching) : undefined}
      {...restProps}
      className={cx(styles.root, className)}
    />
  ) : (
    <div
      className={classNames(
        emptyStyles.empty,
        className,
        `${prefixCls}-${mtPrefixCls}-table-empty`,
      )}
    >
      {emptyDesc || (localTable.emptyText as string)}
    </div>
  );

  return <ConfigProvider theme={themeConfig}>{tableEl}</ConfigProvider>;
}

TableExt.Summary = Summary;
TableExt.SkeletonItem = SkeletonItem;
