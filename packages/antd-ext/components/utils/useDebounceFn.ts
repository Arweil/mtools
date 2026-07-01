import { useCallback, useEffect, useMemo, useRef } from 'react';

type Fn = (...args: any[]) => any;

/** 原生防抖实现，无 lodash 依赖 */
function debounce<T extends Fn>(fn: T, delay: number) {
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const debounced = (...args: Parameters<T>) => {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };

  debounced.cancel = () => {
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
  };

  return debounced;
}

export { debounce };

export default function useDebounceFn<T extends Fn>(func: T, delay: number) {
  const funcRef = useRef(func);
  funcRef.current = func;
  // 通过 ref 调用获取最新回调，避免渲染时 debounced 函数被重新创建
  const debounced = useMemo(() => debounce((...args) => funcRef.current(...args), delay), [delay]);

  useEffect(() => {
    return () => {
      debounced.cancel();
    };
  }, [debounced]);

  return debounced;
}
