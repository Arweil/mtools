import '@testing-library/jest-dom';

// antd 内部依赖 matchMedia，jsdom 不实现它
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

// antd / antd-style 内部使用 ResizeObserver，jsdom 不提供
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
(window as any).ResizeObserver = ResizeObserverStub;

// antd / @rc-component 会调用 getComputedStyle 测量滚动条，jsdom 对伪元素未实现
// 捕获异常并返回空 stub，避免 "Not implemented" 噪声
const { getComputedStyle: _orig } = window;
window.getComputedStyle = (el, pseudo) => {
  if (pseudo) {
    return {
      getPropertyValue: () => '',
      getPropertyPriority: () => '',
      setProperty: () => {},
      removeProperty: () => '',
      item: () => '',
      length: 0,
    } as unknown as CSSStyleDeclaration;
  }

  try {
    const style = _orig.call(window, el, pseudo);
    if (style && !style.getPropertyValue) {
      (style as any).getPropertyValue = () => '';
    }
    return style;
  } catch {
    return {
      getPropertyValue: () => '',
      getPropertyPriority: () => '',
      setProperty: () => {},
      removeProperty: () => '',
      item: () => '',
      length: 0,
    } as unknown as CSSStyleDeclaration;
  }
};
