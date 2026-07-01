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

// antd CSS Variables 模式会读取 getComputedStyle，补全空实现防止报错
const { getComputedStyle: _orig } = window;
window.getComputedStyle = (el, pseudo) => {
  const style = _orig(el, pseudo);
  if (!style.getPropertyValue) {
    (style as any).getPropertyValue = () => '';
  }
  return style;
};
