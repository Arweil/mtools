import { render } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import LayoutExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

// LayoutExt (old structure) has many required props — build a minimal valid set
const noop = () => {};
const minimalProps = {
  menu: [],
  openKeys: [],
  selectedKeys: [],
  tabs: [],
  tabActive: undefined,
  setOpenKeys: noop,
  setSelectedKeys: noop,
  history: { push: noop, listen: () => noop },
  onTabClick: noop,
  onTabRemove: noop,
};

describe('LayoutExt', () => {
  it('renders without crash with minimal props', () => {
    const { container } = renderWithProvider(<LayoutExt {...minimalProps} />);
    expect(container).toBeTruthy();
  });

  it('renders with hermes theme without crash', () => {
    const { container } = renderWithProvider(<LayoutExt {...minimalProps} theme="hermes" />);
    expect(container).toBeTruthy();
  });

  it('renders with zeus theme without crash', () => {
    const { container } = renderWithProvider(<LayoutExt {...minimalProps} theme="zeus" />);
    expect(container).toBeTruthy();
  });

  it('renders menu items when menu prop provided', () => {
    const { getByText } = renderWithProvider(
      <LayoutExt
        {...minimalProps}
        menu={[{ key: 'home', name: 'Home', url: '/home' }]}
        selectedKeys={['home']}
      />,
    );
    expect(getByText('Home')).toBeTruthy();
  });

  it('renders children content', () => {
    const { getByText } = renderWithProvider(
      <LayoutExt {...minimalProps}>
        <div>Page Content</div>
      </LayoutExt>,
    );
    expect(getByText('Page Content')).toBeTruthy();
  });
});
