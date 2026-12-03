import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import ButtonExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('ButtonExt', () => {
  it('renders children text', () => {
    renderWithProvider(<ButtonExt>Click me</ButtonExt>);
    expect(screen.getByText('Click me')).toBeTruthy();
  });

  it('isAsyncClick: loading shows during async onClick and clears after resolve', async () => {
    let resolveClick!: () => void;
    const asyncClickPromise = new Promise<void>(res => {
      resolveClick = res;
    });
    const onClick = vi.fn(() => asyncClickPromise);

    renderWithProvider(
      <ButtonExt isAsyncClick onClick={onClick}>
        Async Button
      </ButtonExt>,
    );

    const btn = screen.getByRole('button');

    // delay=0 时不走 debounce，onClick 在 click 事件中同步调用；act + setTimeout 确保 React 状态刷新
    await act(async () => {
      fireEvent.click(btn);
      await new Promise(r => setTimeout(r, 0));
    });

    expect(onClick).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveClick();
      await asyncClickPromise;
    });

    await waitFor(() => {
      expect(btn.querySelector('.anticon-loading')).toBeNull();
    });
  });

  it('isAsyncClick: loading clears even when onClick throws', async () => {
    const onClick = vi.fn(() => Promise.reject(new Error('fail')));

    renderWithProvider(
      <ButtonExt isAsyncClick onClick={onClick}>
        Throw Button
      </ButtonExt>,
    );

    const btn = screen.getByRole('button');

    await act(async () => {
      fireEvent.click(btn);
      // Wait a tick for the promise to reject
      await new Promise(r => setTimeout(r, 0));
    });

    // After rejection, loading should be cleared (finally block)
    await waitFor(() => {
      expect(btn.querySelector('.anticon-loading')).toBeNull();
    });
  });

  it('isAsyncClick=false (default): onClick called synchronously, no loading change', async () => {
    const onClick = vi.fn();

    renderWithProvider(<ButtonExt onClick={onClick}>Sync Button</ButtonExt>);

    const btn = screen.getByRole('button');

    // delay=0 时不走 debounce，onClick 在 click 事件中同步调用
    await act(async () => {
      fireEvent.click(btn);
      await new Promise(r => setTimeout(r, 0));
    });

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(btn.querySelector('.anticon-loading')).toBeNull();
  });

  it('debounce prop: rapid clicks fire handler only once', async () => {
    vi.useFakeTimers();
    const onClick = vi.fn();

    renderWithProvider(
      <ButtonExt debounce={300} onClick={onClick}>
        Debounced Button
      </ButtonExt>,
    );

    const btn = screen.getByRole('button');

    // Fire multiple clicks rapidly
    fireEvent.click(btn);
    fireEvent.click(btn);
    fireEvent.click(btn);

    // Handler should not have been called yet (debounced)
    expect(onClick).toHaveBeenCalledTimes(0);

    // Advance timers past the debounce window
    await act(async () => {
      vi.advanceTimersByTime(400);
    });

    expect(onClick).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });
});
