import { renderHook } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { AntdExtGlobalContext } from '../../ConfigProviderExt/context';
import * as hermesToken from '../../theme/hermes';
import * as zeusToken from '../../theme/zeus';
import useTokenExt from '../useTokenExt';

function makeWrapper(
  themeExt: 'hermes' | 'zeus' | undefined,
  tokenExt: Record<string, unknown> = {},
) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <AntdExtGlobalContext.Provider value={{ themeExt, tokenExt }}>
        {children}
      </AntdExtGlobalContext.Provider>
    );
  };
}

describe('useTokenExt', () => {
  it('no customTheme, no context themeExt → returns no extension theme or tokens', () => {
    const { result } = renderHook(() => useTokenExt());
    expect(result.current.theme).toBeUndefined();
    expect(result.current.tokenExt).toEqual({});
  });

  it('no customTheme, context themeExt=zeus → returns zeus base tokens', () => {
    const { result } = renderHook(() => useTokenExt(undefined as any), {
      wrapper: makeWrapper('zeus'),
    });
    expect(result.current.theme).toBe('zeus');
    expect(result.current.tokenExt.colorPrimaryL1).toBe(zeusToken.colorPrimaryL1);
  });

  it('customTheme=hermes overrides context themeExt=zeus', () => {
    const { result } = renderHook(() => useTokenExt('hermes'), {
      wrapper: makeWrapper('zeus'),
    });
    expect(result.current.theme).toBe('hermes');
    expect(result.current.tokenExt.colorPrimaryL1).toBe(hermesToken.colorPrimaryL1);
  });

  it('tokenExt from context overrides base theme tokens', () => {
    const customColor = '#123456';
    const { result } = renderHook(() => useTokenExt('hermes'), {
      wrapper: makeWrapper('hermes', { colorPrimaryL1: customColor }),
    });
    expect(result.current.tokenExt.colorPrimaryL1).toBe(customColor);
  });

  it('customTheme replaces context base theme before applying token override', () => {
    const customColor = '#123456';
    const { result } = renderHook(() => useTokenExt('hermes'), {
      wrapper: makeWrapper('zeus', { colorPrimaryL2: customColor }),
    });

    expect(result.current.tokenExt.colorPrimaryL1).toBe(hermesToken.colorPrimaryL1);
    expect(result.current.tokenExt.colorPrimaryL1).not.toBe(zeusToken.colorPrimaryL1);
    expect(result.current.tokenExt.colorPrimaryL2).toBe(customColor);
  });

  it('ignores token overrides when no extension theme is active', () => {
    const customColor = '#123456';
    const { result } = renderHook(() => useTokenExt(), {
      wrapper: makeWrapper(undefined, { colorPrimaryL1: customColor }),
    });

    expect(result.current.theme).toBeUndefined();
    expect(result.current.tokenExt).toEqual({});
  });

  it('returns antd token and themeConfig for component rendering', () => {
    const { result } = renderHook(() => useTokenExt());
    expect(result.current.token).toBeDefined();
    expect(result.current.themeConfig).toBeDefined();
  });
});
