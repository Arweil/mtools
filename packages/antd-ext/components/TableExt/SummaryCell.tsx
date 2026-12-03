import { Table } from 'antd';
import React, { createContext, useContext } from 'react';
import { SkeletonItem } from './SkeletonItem';

const { Summary } = Table;

/** 首屏骨架期间，summary 单元格自动渲染骨架（与表格体一致） */
export const SummaryFetchingContext = createContext(false);

export function SkeletonSummaryCell(props: React.ComponentProps<typeof Summary.Cell>) {
  const fetching = useContext(SummaryFetchingContext);
  const { children, ...rest } = props;
  return <Summary.Cell {...rest}>{fetching ? <SkeletonItem /> : children}</Summary.Cell>;
}
