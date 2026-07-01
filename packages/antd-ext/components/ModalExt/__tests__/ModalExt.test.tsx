import { render, renderHook, screen } from '@testing-library/react';
import { ConfigProvider, Modal } from 'antd';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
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

  describe('static methods smoke tests', () => {
    beforeEach(() => {
      vi.spyOn(Modal, 'confirm').mockImplementation(() => ({
        destroy: () => {},
        update: () => {},
      }));
      vi.spyOn(Modal, 'info').mockImplementation(() => ({ destroy: () => {}, update: () => {} }));
      vi.spyOn(Modal, 'success').mockImplementation(() => ({
        destroy: () => {},
        update: () => {},
      }));
      vi.spyOn(Modal, 'warning').mockImplementation(() => ({
        destroy: () => {},
        update: () => {},
      }));
      vi.spyOn(Modal, 'error').mockImplementation(() => ({ destroy: () => {}, update: () => {} }));
    });

    it('ModalExt.confirm is a function', () => {
      expect(typeof ModalExt.confirm).toBe('function');
    });

    it('ModalExt.info is a function', () => {
      expect(typeof ModalExt.info).toBe('function');
    });

    it('ModalExt.success is a function', () => {
      expect(typeof ModalExt.success).toBe('function');
    });

    it('ModalExt.warning is a function', () => {
      expect(typeof ModalExt.warning).toBe('function');
    });

    it('ModalExt.error is a function', () => {
      expect(typeof ModalExt.error).toBe('function');
    });

    it('ModalExt.useModal is a function', () => {
      expect(typeof ModalExt.useModal).toBe('function');
    });
  });
});
