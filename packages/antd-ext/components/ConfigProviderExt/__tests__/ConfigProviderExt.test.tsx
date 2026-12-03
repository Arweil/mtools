import { render, renderHook, screen } from '@testing-library/react';
import { theme as antdTheme } from 'antd';
import { useContext } from 'react';
import { describe, expect, it } from 'vitest';
import * as hermesToken from '../../theme/hermes';
import * as zeusToken from '../../theme/zeus';
import useTokenExt from '../../utils/useTokenExt';
import { AntdExtGlobalContext } from '../context';
import ConfigProviderExt from '../index';

describe('ConfigProviderExt', () => {
  it('renders children without crash', () => {
    render(
      <ConfigProviderExt>
        <span>child</span>
      </ConfigProviderExt>,
    );
    expect(screen.getByText('child')).toBeTruthy();
  });

  it('does not enable an extension theme by default', () => {
    let capturedTheme: string | undefined;
    function Consumer() {
      const { themeExt } = useContext(AntdExtGlobalContext);
      capturedTheme = themeExt;
      return null;
    }
    render(
      <ConfigProviderExt>
        <Consumer />
      </ConfigProviderExt>,
    );
    expect(capturedTheme).toBeUndefined();
  });

  it('custom themeExt=zeus prop is forwarded to context', () => {
    let capturedTheme: string | undefined;
    function Consumer() {
      const { themeExt } = useContext(AntdExtGlobalContext);
      capturedTheme = themeExt;
      return null;
    }
    render(
      <ConfigProviderExt themeExt="zeus">
        <Consumer />
      </ConfigProviderExt>,
    );
    expect(capturedTheme).toBe('zeus');
  });

  it('tokenExt override is kept as raw context tokenExt', () => {
    const customColor = '#abcdef';
    let capturedToken: Record<string, unknown> | undefined;
    function Consumer() {
      const { tokenExt } = useContext(AntdExtGlobalContext);
      capturedToken = tokenExt as Record<string, unknown>;
      return null;
    }
    render(
      <ConfigProviderExt tokenExt={{ colorPrimaryL1: customColor }}>
        <Consumer />
      </ConfigProviderExt>,
    );
    expect(capturedToken?.colorPrimaryL1).toBe(customColor);
  });

  it('applies tokenExt to a locally overridden child theme without leaking provider base tokens', () => {
    const customColor = '#123456';
    const { result } = renderHook(() => useTokenExt('hermes'), {
      wrapper: ({ children }) => (
        <ConfigProviderExt themeExt="zeus" tokenExt={{ colorPrimaryL2: customColor }}>
          {children}
        </ConfigProviderExt>
      ),
    });

    expect(result.current.theme).toBe('hermes');
    expect(result.current.tokenExt.colorPrimaryL1).toBe(hermesToken.colorPrimaryL1);
    expect(result.current.tokenExt.colorPrimaryL1).not.toBe(zeusToken.colorPrimaryL1);
    expect(result.current.tokenExt.colorPrimaryL2).toBe(customColor);
  });

  it('nested provider without themeExt disables extension theme and resets antd theme inheritance', () => {
    const { result } = renderHook(
      () => {
        const { token } = antdTheme.useToken();
        const themeExt = useTokenExt();
        return { colorPrimary: token.colorPrimary, themeExt };
      },
      {
        wrapper: ({ children }) => (
          <ConfigProviderExt themeExt="zeus">
            <ConfigProviderExt>{children}</ConfigProviderExt>
          </ConfigProviderExt>
        ),
      },
    );

    expect(result.current.themeExt.theme).toBeUndefined();
    expect(result.current.themeExt.tokenExt).toEqual({});
    expect(result.current.colorPrimary).toBe(antdTheme.defaultSeed.colorPrimary);
    expect(result.current.colorPrimary).not.toBe(zeusToken.colorPrimaryL1);
  });
});
