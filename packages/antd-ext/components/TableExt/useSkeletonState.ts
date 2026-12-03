import type { SpinProps } from 'antd/es/spin';
import { useEffect, useState } from 'react';
import { resolveLoadingState } from './utils';

/**
 * 首屏骨架屏状态机：仅首次 loading=true 且无数据时进入骨架态，
 * loading 转为 false 后进入终态，后续翻页用 loading 蒙层。
 */
export function useSkeletonState(
  useSkeleton: boolean,
  loading: boolean | SpinProps | undefined,
  hasData: boolean,
) {
  const curLoadingState = resolveLoadingState(loading);
  const enableSkeleton = useSkeleton && curLoadingState !== undefined;
  const [skeletonPhase, setSkeletonPhase] = useState<'idle' | 'loading' | 'done'>(() =>
    enableSkeleton && curLoadingState === true ? 'loading' : 'idle',
  );

  useEffect(() => {
    if (!enableSkeleton || skeletonPhase === 'done') return;
    if (curLoadingState === true) {
      if (!hasData) setSkeletonPhase('loading');
    } else if (curLoadingState === false) {
      setSkeletonPhase('done');
    }
  }, [curLoadingState, enableSkeleton, hasData, skeletonPhase]);

  return enableSkeleton && skeletonPhase === 'loading';
}
