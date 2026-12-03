import { render } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';
import ConfigProviderExt from '../../ConfigProviderExt';
import LayoutExt from '../index';
import type { LayoutExtProps } from '../types';

function renderWithProvider(ui: React.ReactElement, themeExt: LayoutExtProps['theme'] = 'hermes') {
  return render(<ConfigProviderExt themeExt={themeExt}>{ui}</ConfigProviderExt>);
}

const noop = () => {};
const minimalProps: LayoutExtProps = {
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

  it('uses ConfigProviderExt theme when theme prop is omitted', () => {
    const { container } = renderWithProvider(<LayoutExt {...minimalProps} />, 'zeus');
    expect(container.querySelector('.ant-zeus-sider')).toBeTruthy();
  });

  it('renders when history.listen is not provided', () => {
    const { container } = renderWithProvider(
      <LayoutExt
        {...minimalProps}
        history={{ push: noop, location: { pathname: '/home', search: '' } }}
      />,
    );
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
