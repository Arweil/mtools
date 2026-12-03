import { render, screen } from '@testing-library/react';
import { ConfigProvider } from 'antd';
import React from 'react';
import { describe, expect, it } from 'vitest';
import * as hermes from '../../theme/hermes';
import { createAntdExtTheme } from '../../utils';
import InputExt from '../index';

function renderWithProvider(ui: React.ReactElement) {
  return render(<ConfigProvider>{ui}</ConfigProvider>);
}

describe('InputExt', () => {
  it('renders outline mode without leaking extension props to the input DOM', () => {
    const { container } = renderWithProvider(
      <InputExt outline label="Name" isRequired placeholder="请输入" />,
    );

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(container.querySelector('input[outline]')).toBeNull();
    expect(container.querySelector('input[label]')).toBeNull();
    expect(container.querySelector('input[isrequired]')).toBeNull();
  });

  it('does not leak theme prop to Search input DOM', () => {
    const { container } = renderWithProvider(
      <InputExt.Search theme="hermes" placeholder="Search" />,
    );

    expect(screen.getByPlaceholderText('Search')).toBeInTheDocument();
    expect(container.querySelector('[theme]')).toBeNull();
  });

  it('supports outline props on input subcomponents without leaking them to DOM', () => {
    const { container } = renderWithProvider(
      <>
        <InputExt.Search outline label="Search label" isRequired placeholder="Search" />
        <InputExt.Password outline label="Password label" placeholder="Password" />
        <InputExt.TextArea outline label="TextArea label" placeholder="TextArea" />
      </>,
    );

    expect(screen.getByText('Search label')).toBeInTheDocument();
    expect(screen.getByText('Password label')).toBeInTheDocument();
    expect(screen.getByText('TextArea label')).toBeInTheDocument();
    expect(container.querySelector('[outline]')).toBeNull();
    expect(container.querySelector('[label]')).toBeNull();
    expect(container.querySelector('[isrequired]')).toBeNull();
  });

  it('passes className to the base input once', () => {
    renderWithProvider(<InputExt className="custom-input" placeholder="Base input" />);

    expect(screen.getByPlaceholderText('Base input')).toHaveClass('custom-input');
  });

  it('removes inner focus border styles in outline allowClear mode', () => {
    const { container } = renderWithProvider(
      <InputExt outline label="Clearable" allowClear placeholder="Clearable input" />,
    );

    const affixWrapper = container.querySelector('.ant-input-affix-wrapper') as HTMLElement;
    const input = screen.getByPlaceholderText('Clearable input');

    expect(affixWrapper).toHaveStyle({
      border: '0px',
      outline: 'none',
      boxShadow: 'none',
      height: '30px',
    });
    expect(input).toHaveStyle({
      border: '0px',
      outline: 'none',
      boxShadow: 'none',
      height: '30px',
      lineHeight: '30px',
    });
  });

  it('passes className to input subcomponents in non-outline mode', () => {
    renderWithProvider(
      <>
        <InputExt.Search className="custom-search" placeholder="Search" />
        <InputExt.Password className="custom-password" placeholder="Password" />
        <InputExt.TextArea className="custom-textarea" placeholder="TextArea" />
      </>,
    );

    expect(screen.getByPlaceholderText('Search').closest('.ant-input-search')).toHaveClass(
      'custom-search',
    );
    expect(screen.getByPlaceholderText('Password').closest('.ant-input-password')).toHaveClass(
      'custom-password',
    );
    expect(screen.getByPlaceholderText('TextArea')).toHaveClass('custom-textarea');
  });

  it('sets shared Input focus styles through global Input theme tokens', () => {
    const theme = createAntdExtTheme(hermes);
    const inputTokens = theme.components?.Input as Record<string, unknown> | undefined;

    expect(inputTokens).toMatchObject({
      activeBorderColor: hermes.colorPrimaryL3,
      hoverBorderColor: hermes.colorPrimaryL3,
      activeShadow: 'none',
    });
  });
});
