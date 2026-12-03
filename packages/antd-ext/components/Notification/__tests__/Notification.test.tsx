import { renderHook } from '@testing-library/react';
import { notification } from 'antd';
import type { NotificationInstance } from 'antd/es/notification/interface';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ConfigProviderExt from '../../ConfigProviderExt';
import notificationExt from '../index';

describe('notificationExt', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  function mockUseNotification() {
    const apiNotification = {
      success: vi.fn(),
      error: vi.fn(),
      info: vi.fn(),
      warning: vi.fn(),
      open: vi.fn(),
      destroy: vi.fn(),
    } as unknown as NotificationInstance;

    vi.spyOn(notification, 'useNotification').mockReturnValue([
      apiNotification,
      <div key="holder" />,
    ]);

    return apiNotification;
  }

  it('uses native notification props when no extension theme is set', () => {
    const apiNotification = mockUseNotification();
    const { result } = renderHook(() => notificationExt.useNotification());

    result.current[0].success({
      message: 'Saved',
      description: 'The record has been saved.',
      needBtn: true,
    });

    const config = vi.mocked(apiNotification.success).mock.calls[0][0];
    expect(config.actions).toBeDefined();
    expect(config.duration).toBe(0);
    expect(config.closeIcon).toBeUndefined();
    expect(config.style).toBeUndefined();
    expect(config.className).toBeUndefined();
  });

  it('preserves user actions without replacing them', () => {
    const apiNotification = mockUseNotification();
    const actions = <button type="button">Retry</button>;
    const { result } = renderHook(() => notificationExt.useNotification());

    result.current[0].success({ message: 'Failed', actions });

    const config = vi.mocked(apiNotification.success).mock.calls[0][0];
    expect(config.actions).toBe(actions);
  });

  it('uses the user key for needBtn close action', () => {
    const apiNotification = mockUseNotification();
    const { result } = renderHook(() => notificationExt.useNotification());

    result.current[0].success({
      key: 'upload-result',
      message: 'Uploaded',
      needBtn: true,
    });

    const config = vi.mocked(apiNotification.success).mock.calls[0][0];

    expect(config.key).toBe('upload-result');
    expect(React.isValidElement(config.actions)).toBe(true);

    if (React.isValidElement<{ onClick: () => void }>(config.actions)) {
      config.actions.props.onClick();
    }

    expect(apiNotification.destroy).toHaveBeenCalledWith('upload-result');
  });

  it('adds not-description class when notification has no description', () => {
    const apiNotification = mockUseNotification();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ConfigProviderExt themeExt="hermes">{children}</ConfigProviderExt>
    );
    const { result } = renderHook(() => notificationExt.useNotification(), { wrapper });

    result.current[0].success({ message: 'No desc' });

    const config = vi.mocked(apiNotification.success).mock.calls[0][0];
    expect(config.className).toContain('not-description');
  });

  it('omits not-description class when notification has a description', () => {
    const apiNotification = mockUseNotification();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ConfigProviderExt themeExt="hermes">{children}</ConfigProviderExt>
    );
    const { result } = renderHook(() => notificationExt.useNotification(), { wrapper });

    result.current[0].success({ message: 'With desc', description: 'Has description' });

    const config = vi.mocked(apiNotification.success).mock.calls[0][0];
    expect(config.className).not.toContain('not-description');
  });

  it('useNotification reads themeExt from ConfigProviderExt context', () => {
    const apiNotification = mockUseNotification();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ConfigProviderExt themeExt="hermes">{children}</ConfigProviderExt>
    );
    const { result } = renderHook(() => notificationExt.useNotification(), { wrapper });

    result.current[0].success({ message: 'Saved' });

    const config = vi.mocked(apiNotification.success).mock.calls[0][0];
    expect(config.className).toContain('css-');
    expect(config.closeIcon).toBeNull();
    expect(config.style).toEqual({ width: 300 });
  });

  it('applies themed className under custom prefixCls', () => {
    const apiNotification = mockUseNotification();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ConfigProviderExt prefixCls="test" themeExt="hermes">
        {children}
      </ConfigProviderExt>
    );
    const { result } = renderHook(() => notificationExt.useNotification(), { wrapper });

    result.current[0].success({ message: 'Saved' });

    const config = vi.mocked(apiNotification.success).mock.calls[0][0];
    expect(config.className).toContain('css-');
  });

  it('supports a local theme override from hook api config', () => {
    const apiNotification = mockUseNotification();
    const { result } = renderHook(() => notificationExt.useNotification());

    result.current[0].open({ message: 'Native', theme: 'hermes' });

    const config = vi.mocked(apiNotification.open).mock.calls[0][0];
    expect(config.message).toBe('Native');
    expect(config.className).toContain('css-');
    expect(config.closeIcon).toBeNull();
    expect(config.icon).toBeUndefined();
  });

  it('does not expose themed static notification wrappers', () => {
    expect(typeof notificationExt.useNotification).toBe('function');
    expect('success' in notificationExt).toBe(false);
    expect('info' in notificationExt).toBe(false);
    expect('warning' in notificationExt).toBe(false);
    expect('error' in notificationExt).toBe(false);
    expect('open' in notificationExt).toBe(false);
  });
});
