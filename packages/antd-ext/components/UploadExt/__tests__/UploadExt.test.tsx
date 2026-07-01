import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import UploadExt from '../UploadExt';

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
    // Default custom mode renders a PlusOutlined icon and a text button
    expect(
      document.querySelector('.anticon-plus') || document.querySelector('.anticon-upload'),
    ).toBeTruthy();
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
});
