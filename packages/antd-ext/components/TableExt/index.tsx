import { Empty, Table } from 'antd';
import { useLocale } from 'antd/es/locale';
import { useMemo } from 'react';
import type { PaginationLocaleExt } from '../locale/interface';
import { usePrefixCls } from '../utils';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import { SkeletonItem } from './SkeletonItem';
import { SkeletonSummaryCell, SummaryFetchingContext } from './SummaryCell';
import type { TableExtProps } from './type';
import { useFormattedColumns } from './useFormattedColumns';
import { useSkeletonState } from './useSkeletonState';
import useStyles from './useStyles';
import { resolvePager } from './utils';

export type { ColumnGroupTypeExt, ColumnsTypeExt, ColumnTypeExt, TableExtProps } from './type';

export default function TableExt<RecordType extends object = Record<string, unknown>>(
  props: TableExtProps<RecordType>,
) {
  const [localTable] = useLocale('Table');
  const [localPagination] = useLocale('Pagination');

  const {
    columns,
    dataSource,
    tdTooltip,
    emptyDesc,
    loading,
    useSkeleton = false,
    useEmpty = false,
    pagination,
    rowSelection: rowSelectionProp,
    summary,
    cellEllipsisRows = 1,
    className,
    theme: customThemeProp,
    ...restProps
  } = props;

  const { prefixCls, mtPrefixCls } = usePrefixCls();
  const { themeConfig, tokenExt, theme } = useTokenExt(customThemeProp);
  const { styles, cx } = useStyles({ theme, tokenExt });

  const rowSelection = useMemo(
    () =>
      rowSelectionProp ? { ...(theme ? { columnWidth: 48 } : {}), ...rowSelectionProp } : undefined,
    [theme, rowSelectionProp],
  );

  const hasData = useMemo(() => !!(dataSource && dataSource.length > 0), [dataSource]);
  const fetching = useSkeletonState(useSkeleton, loading, hasData);

  const finDataSource = useMemo(() => {
    if (fetching && !hasData) {
      const firstPageMax =
        (pagination && pagination.pageSizeOptions && Number(pagination.pageSizeOptions[0])) || 10;
      return new Array(firstPageMax).fill({}) as readonly RecordType[];
    }
    return dataSource;
  }, [fetching, hasData, dataSource, pagination]);

  const formattedCols = useFormattedColumns({
    columns,
    fetching,
    cellEllipsisRows,
    tdTooltip,
    theme,
    tokenExt,
  });

  const emptyDescription = emptyDesc || (localTable.emptyText as string);
  const EmptyText = useMemo(
    () => <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyDescription} />,
    [emptyDescription],
  );

  const pager = useMemo(
    () => resolvePager(hasData, pagination, finDataSource, localPagination as PaginationLocaleExt),
    [hasData, pagination, finDataSource, localPagination],
  );

  const showTable = (finDataSource && finDataSource.length > 0) || (!useSkeleton && !useEmpty);

  const tableEl = showTable ? (
    <SummaryFetchingContext.Provider value={fetching}>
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
        summary={summary}
        {...restProps}
        className={cx(styles.root, className)}
      />
    </SummaryFetchingContext.Provider>
  ) : (
    <div
      className={cx(
        styles.empty,
        styles.root,
        className,
        `${prefixCls}-${mtPrefixCls}-table-empty`,
      )}
    >
      {emptyDescription}
    </div>
  );

  return renderWithTheme(customThemeProp, themeConfig, tableEl);
}

TableExt.Summary = { ...Table.Summary, Cell: SkeletonSummaryCell };
TableExt.SkeletonItem = SkeletonItem;
