import { renderHook } from '@testing-library/react';
import React from 'react';
import { describe, expect, it } from 'vitest';
import { AntdExtGlobalContext } from '../../ConfigProviderExt/context';
import useMapTheme from '../useMapTheme';

function makeWrapper(themeExt: 'hermes' | 'zeus' | 'default') {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <AntdExtGlobalContext.Provider value={{ themeExt, mergedTokenExt: {} }}>
        {children}
      </AntdExtGlobalContext.Provider>
    );
  };
}

describe('useMapTheme', () => {
  it('no context override, no prop → theme defaults to hermes', () => {
    const { result } = renderHook(() => useMapTheme({}));
    expect(result.current.theme).toBe('hermes');
  });

  it('context themeExt=zeus, no prop → theme is zeus', () => {
    const { result } = renderHook(() => useMapTheme({}), {
      wrapper: makeWrapper('zeus'),
    });
    expect(result.current.theme).toBe('zeus');
  });

  it('context themeExt=zeus but prop theme=hermes → component prop wins', () => {
    const { result } = renderHook(() => useMapTheme({ theme: 'hermes' }), {
      wrapper: makeWrapper('zeus'),
    });
    expect(result.current.theme).toBe('hermes');
  });

  it('theme=default → tokenExt is empty object', () => {
    const { result } = renderHook(() => useMapTheme({ theme: 'default' }), {
      wrapper: makeWrapper('default'),
    });
    expect(result.current.tokenExt).toEqual({});
  });

  it('returns token, themeConfig, and prefix', () => {
    const { result } = renderHook(() => useMapTheme({}));
    expect(result.current.token).toBeDefined();
    expect(result.current.themeConfig).toBeDefined();
    expect(typeof result.current.prefix).toBe('string');
  });
});
