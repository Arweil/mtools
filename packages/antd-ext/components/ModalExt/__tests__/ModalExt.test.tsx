import { render, renderHook, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import ConfigProviderExt from '../../ConfigProviderExt';
import ModalExt from '../index';
import useModal from '../useModal';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('ModalExt', () => {
  it('renders as a standard modal with title, children, and open=true', () => {
    renderWithProvider(
      <ModalExt open title="Test Modal" onCancel={() => {}}>
        <p>Modal content</p>
      </ModalExt>,
    );
    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Modal content')).toBeInTheDocument();
  });

  it('does not render content when open=false', () => {
    renderWithProvider(
      <ModalExt open={false} title="Hidden Modal">
        <p>Hidden content</p>
      </ModalExt>,
    );
    expect(screen.queryByText('Hidden Modal')).toBeNull();
  });

  it('supports extended modal shell when themeExt is provided', () => {
    render(
      <ConfigProviderExt themeExt="zeus">
        <ModalExt
          open
          title="Themed Modal"
          backgroundImg={<span>Background image</span>}
          icon={<span data-testid="custom-icon">Custom icon</span>}
          onCancel={() => {}}
        >
          <span>Themed content</span>
        </ModalExt>
      </ConfigProviderExt>,
    );

    expect(screen.getByText('Background image')).toBeInTheDocument();
    expect(screen.getByText('Custom icon')).toBeInTheDocument();
    expect(screen.getByText('Themed Modal')).toBeInTheDocument();
    expect(screen.getByText('Themed content')).toBeInTheDocument();
  });

  it('useModal returns [api, contextHolder] tuple', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ConfigProvider>{children}</ConfigProvider>
    );
    const { result } = renderHook(() => useModal(), { wrapper });
    const [api, contextHolder] = result.current;
    expect(Array.isArray(result.current)).toBe(true);
    expect(typeof api.confirm).toBe('function');
    expect(typeof api.info).toBe('function');
    expect(typeof api.success).toBe('function');
    expect(typeof api.warning).toBe('function');
    expect(typeof api.error).toBe('function');
    // contextHolder is a React element (null or JSX)
    expect(contextHolder === null || React.isValidElement(contextHolder)).toBe(true);
  });

  describe('static API boundary', () => {
    it('exposes useModal but does not wrap antd static methods', () => {
      expect(typeof ModalExt.useModal).toBe('function');
      expect('confirm' in ModalExt).toBe(false);
      expect('info' in ModalExt).toBe(false);
      expect('success' in ModalExt).toBe(false);
      expect('warning' in ModalExt).toBe(false);
      expect('error' in ModalExt).toBe(false);
    });
  });
});
