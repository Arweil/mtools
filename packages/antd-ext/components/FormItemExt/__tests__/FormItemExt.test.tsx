import { render, screen } from '@testing-library/react';
import { ConfigProvider, Form, Input } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import FormItemExtDefault from '../index';

// Mix is the default export; it internally delegates to FormItemExt or Form.Item
const FormItemExt = FormItemExtDefault;

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('FormItemExt', () => {
  it('renders children without crashing', () => {
    renderWithProvider(
      <Form>
        <FormItemExt name="field">
          <Input />
        </FormItemExt>
      </Form>,
    );
    expect(document.querySelector('input')).toBeInTheDocument();
  });

  it('passes label prop through to antd Form.Item', () => {
    renderWithProvider(
      <Form>
        <FormItemExt label="My Label" name="field">
          <Input />
        </FormItemExt>
      </Form>,
    );
    expect(screen.getByText('My Label')).toBeInTheDocument();
  });

  it('required prop shows required marker', () => {
    const { container } = renderWithProvider(
      <Form>
        <FormItemExt label="Required Field" name="field" required>
          <Input />
        </FormItemExt>
      </Form>,
    );
    // antd adds aria-required or a required marker element
    const requiredMark = container.querySelector('.ant-form-item-required');
    expect(requiredMark).toBeInTheDocument();
  });

  it('renders inside ConfigProvider without error', () => {
    expect(() =>
      renderWithProvider(
        <Form>
          <FormItemExt name="test" label="Test">
            <Input />
          </FormItemExt>
        </Form>,
      ),
    ).not.toThrow();
  });
});
