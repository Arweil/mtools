import { useEffect, useMemo, useRef } from 'react';

/** 无第三方依赖的防抖实现 */
function debounce<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => TResult,
  delay: number,
) {
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const debounced = (...args: TArgs) => {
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

export default function useDebounceFn<TArgs extends unknown[], TResult>(
  func: (...args: TArgs) => TResult,
  delay: number,
) {
  const funcRef = useRef(func);
  funcRef.current = func;
  // 通过 ref 调用获取最新回调，避免渲染时 debounced 函数被重新创建
  const debounced = useMemo(
    () => debounce((...args: TArgs) => funcRef.current(...args), delay),
    [delay],
  );

  useEffect(() => {
    return () => {
      debounced.cancel();
    };
  }, [debounced]);

  return debounced;
}
