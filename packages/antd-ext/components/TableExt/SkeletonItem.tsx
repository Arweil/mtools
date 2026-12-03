import { Skeleton } from 'antd';

/** 骨架屏单元格占位组件 */
export function SkeletonItem() {
  return <Skeleton.Input block style={{ minWidth: 'initial', height: 22 }} />;
}
