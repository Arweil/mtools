import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import UploadExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('UploadExt', () => {
  it('renders without crash (default picture-card mode)', () => {
    const { container } = renderWithProvider(<UploadExt />);
    expect(container).toBeTruthy();
  });

  it('renders upload button in default mode', () => {
    renderWithProvider(<UploadExt />);
    expect(document.querySelector('.anticon-upload')).toBeTruthy();
  });

  it('renders with explicit listType text without crash', () => {
    const { container } = renderWithProvider(<UploadExt listType="text" />);
    expect(container).toBeTruthy();
  });

  it('renders with maxCount prop without crash', () => {
    const { container } = renderWithProvider(<UploadExt maxCount={3} />);
    expect(container).toBeTruthy();
  });

  it('renders custom children when provided', () => {
    renderWithProvider(
      <UploadExt listType="text">
        <button>Upload File</button>
      </UploadExt>,
    );
    expect(screen.getByText('Upload File')).toBeTruthy();
  });

  it('renders with a fileList of images without crash', () => {
    const fileList = [
      {
        uid: '1',
        name: 'photo.jpg',
        status: 'done' as const,
        url: 'http://example.com/photo.jpg',
      },
    ];
    const { container } = renderWithProvider(<UploadExt fileList={fileList} />);
    expect(container).toBeTruthy();
  });

  it('does not leak the extension theme prop to DOM', () => {
    const { container } = renderWithProvider(<UploadExt theme="hermes" />);
    expect(container.querySelector('[theme]')).toBeNull();
  });

  it('hides default trigger when controlled fileList reaches maxCount', () => {
    const fileList = [
      {
        uid: '1',
        name: 'photo.jpg',
        status: 'done' as const,
        url: 'http://example.com/photo.jpg',
      },
    ];
    const { container } = renderWithProvider(<UploadExt maxCount={1} fileList={fileList} />);
    expect(container.querySelector('.ant-upload-select')).toHaveClass('ant-upload-hidden');
  });

  it('renders with hermes theme without crash', () => {
    const { container } = renderWithProvider(<UploadExt theme="hermes" />);
    expect(container).toBeTruthy();
  });

  it('renders with zeus theme without crash', () => {
    const { container } = renderWithProvider(<UploadExt theme="zeus" />);
    expect(container).toBeTruthy();
  });
});
