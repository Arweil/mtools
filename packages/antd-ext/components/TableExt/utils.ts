import type { SpinProps } from 'antd/es/spin';
import type { TablePaginationConfig } from 'antd/es/table';
import type { PaginationLocaleExt } from '../locale/interface';
import type { ColumnGroupTypeExt } from './type';

/** 从 `loading`（boolean | SpinProps）中解析受控的 spinning 布尔状态 */
export function resolveLoadingState(loading: boolean | SpinProps | undefined): boolean | undefined {
  if (typeof loading === 'boolean') return loading;
  if (loading && typeof loading === 'object' && loading.spinning !== undefined) {
    return loading.spinning;
  }
  return undefined;
}

/** 浅拷贝列树并对每个节点执行 callback（用于包裹默认 render） */
export function forEachTree<T>(
  tree: ColumnGroupTypeExt<T>,
  callback: (treeNode: ColumnGroupTypeExt<T>) => void,
): ColumnGroupTypeExt<T> | undefined {
  if (tree === null) return undefined;
  const copyTree = { ...tree };
  callback(copyTree);
  if (copyTree.children && copyTree.children.length > 0) {
    const cols: ColumnGroupTypeExt<T>[] = [];
    copyTree.children.forEach(item => {
      const child = forEachTree(item as ColumnGroupTypeExt<T>, callback);
      if (child) cols.push(child);
    });
    copyTree.children = cols;
  }
  return copyTree;
}

/** 分页：无数据隐藏；total 超过首页尺寸显示分页器（含"共 N 条"文案），否则隐藏 */
export function resolvePager(
  hasData: boolean,
  pagination: TablePaginationConfig | false | undefined,
  finDataSource: readonly unknown[] | undefined,
  localPagination: PaginationLocaleExt,
): TablePaginationConfig | false | undefined {
  if (!hasData) return { placement: ['none', 'none'] };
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
        const template = localPagination.showTotalTemplate || '共${total}条数据';
        return template.replace('${total}', totalCount.toString());
      },
      ...pagination,
    };
  }
  return false;
}
