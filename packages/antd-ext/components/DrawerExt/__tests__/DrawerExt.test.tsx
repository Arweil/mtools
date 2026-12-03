import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfigProvider, theme as antdTheme } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import ConfigProviderExt from '../../ConfigProviderExt';
import DrawerExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

function TokenProbe() {
  const { token } = antdTheme.useToken();
  return <span data-testid="drawer-token-primary">{token.colorPrimary}</span>;
}

describe('DrawerExt', () => {
  it('renders footer actions with custom labels', () => {
    renderWithProvider(
      <DrawerExt open getContainer={false} title="Drawer title" cancelText="Back" okText="Save" />,
    );

    expect(screen.getByText('Drawer title')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('keeps function styles and merges them into semantic slots', () => {
    const { container } = renderWithProvider(
      <DrawerExt
        open
        getContainer={false}
        title="Drawer title"
        styles={() => ({
          body: { padding: 0 },
          footer: { background: 'rgb(1, 2, 3)' },
        })}
      />,
    );

    expect(container.querySelector('.ant-drawer-body')).toHaveStyle({ padding: '0px' });
    expect(container.querySelector('.ant-drawer-footer')).toHaveStyle({
      background: 'rgb(1, 2, 3)',
    });
  });

  it('keeps drawer className on the panel and rootClassName on the root', () => {
    const { container } = renderWithProvider(
      <DrawerExt
        open
        getContainer={false}
        title="Drawer title"
        className="custom-panel"
        rootClassName="custom-root"
      />,
    );

    const drawerRoot = container.querySelector('.ant-drawer');
    const drawerSection = container.querySelector('.ant-drawer-section');

    expect(drawerRoot).toHaveClass('custom-root');
    expect(drawerRoot).not.toHaveClass('custom-panel');
    expect(drawerRoot?.className).toContain('css-');
    expect(drawerSection).toHaveClass('custom-panel');
  });

  it('inherits outer antd theme when component theme is not explicitly set', () => {
    render(
      <ConfigProviderExt theme={{ token: { colorPrimary: '#135790' } }}>
        <DrawerExt open getContainer={false} title="Drawer title">
          <TokenProbe />
        </DrawerExt>
      </ConfigProviderExt>,
    );

    expect(screen.getByTestId('drawer-token-primary')).toHaveTextContent('#135790');
  });

  it('uses onClose for cancel action and onOk for ok action', async () => {
    const user = userEvent.setup();
    const onOk = vi.fn();
    const onClose = vi.fn();

    renderWithProvider(
      <DrawerExt
        open
        getContainer={false}
        title="Drawer title"
        cancelText="Back"
        okText="Save"
        onClose={onClose}
        onOk={onOk}
        cancelButtonProps={{ 'data-testid': 'cancel-button' }}
        okButtonProps={{ 'data-testid': 'ok-button' }}
      />,
    );

    await user.click(screen.getByTestId('cancel-button'));
    await user.click(screen.getByTestId('ok-button'));

    expect(onClose).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(onOk).toHaveBeenCalledTimes(1);
    });
  });
});
