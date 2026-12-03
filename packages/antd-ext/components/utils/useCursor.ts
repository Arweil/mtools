import { useRef } from 'react';

/**
 * 在格式化改变文本长度后，保持光标位置。
 * 纯浏览器 Selection API 实现，无三方依赖。
 */
export function useCursor(input: HTMLInputElement | null | undefined, focused: boolean) {
  const selectionRef = useRef<{
    start: number | null;
    beforeTxt: string;
    afterTxt: string;
  } | null>(null);

  function recordCursor() {
    if (!input) return;
    try {
      const { selectionStart: start, selectionEnd: end, value } = input;
      if (start === null || end === null) return;
      selectionRef.current = {
        start,
        beforeTxt: value.substring(0, start),
        afterTxt: value.substring(end),
      };
    } catch {
      // 某些输入类型无法读取 selectionStart，忽略
    }
  }

  function restoreCursor() {
    if (!input || !selectionRef.current || !focused) return;
    try {
      const { value } = input;
      const { beforeTxt, afterTxt, start } = selectionRef.current;
      let startPos = value.length;
      if (value.startsWith(beforeTxt)) {
        startPos = beforeTxt.length;
      } else if (value.endsWith(afterTxt)) {
        startPos = value.length - afterTxt.length;
      } else if (start && start > 0) {
        const beforeLastChar = beforeTxt[start - 1];
        const newIndex = value.indexOf(beforeLastChar, start - 1);
        if (newIndex !== -1) startPos = newIndex + 1;
      }
      input.setSelectionRange(startPos, startPos);
    } catch {
      // 光标恢复失败时忽略
    }
  }

  return [recordCursor, restoreCursor] as const;
}
