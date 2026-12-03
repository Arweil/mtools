import type { ColumnType, TableProps } from 'antd/es/table';
import type { TooltipProps } from 'antd/es/tooltip';
import type { Theme } from '../ConfigProviderExt/context';

export interface ColumnTypeExt<RecordType> extends ColumnType<RecordType> {
  useDefaultRender?: boolean;
}

export interface ColumnGroupTypeExt<RecordType>
  extends Omit<ColumnTypeExt<RecordType>, 'dataIndex'> {
  children?: ColumnsTypeExt<RecordType>[];
}

export type ColumnsTypeExt<RecordType> = ColumnGroupTypeExt<RecordType> | ColumnTypeExt<RecordType>;

export interface TableExtProps<RecordType extends object = Record<string, unknown>>
  extends Omit<TableProps<RecordType>, 'columns'> {
  columns?: ColumnsTypeExt<RecordType>[];
  tdTooltip?: TooltipProps;
  emptyDesc?: string;
  useSkeleton?: boolean;
  useEmpty?: boolean;
  cellEllipsisRows?: number;
  theme?: Theme;
}
