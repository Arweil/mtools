import type React from 'react';
import { useEffect, useLayoutEffect, useRef } from 'react';

/** useLayoutEffect 跳过首次渲染，仅在更新时执行。 */
export function useUpdateLayoutEffect(callback: () => void, deps: React.DependencyList) {
  const firstMountRef = useRef(true);
  useLayoutEffect(() => {
    if (!firstMountRef.current) {
      return callback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    if (firstMountRef.current) {
      firstMountRef.current = false;
    }
  }, []);
}
