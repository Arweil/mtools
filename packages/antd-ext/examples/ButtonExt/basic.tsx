import type { Theme } from '@m-tools/antd-ext';
import { ButtonExt, Radio, Space } from '@m-tools/antd-ext';
import type { CSSProperties } from 'react';
import { useState } from 'react';

const styles: Record<string, CSSProperties> = {
  shell: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  toolbar: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    width: 'fit-content',
    padding: '8px 12px',
    border: '1px solid #e5e7eb',
    borderRadius: 6,
    background: '#f7f9fc',
  },
  label: {
    color: '#4b5563',
    fontSize: 14,
    lineHeight: '22px',
  },
  preview: {
    padding: 16,
    border: '1px solid #edf0f5',
    borderRadius: 6,
    background: '#fff',
  },
};

type ThemeOption = Theme | 'none';

function ButtonGroup({ theme }: { theme?: Theme }) {
  return (
    <Space wrap>
      <ButtonExt type="primary" theme={theme}>
        主要按钮
      </ButtonExt>
      <ButtonExt type="primary" ghost theme={theme}>
        主要幽灵
      </ButtonExt>
      <ButtonExt theme={theme}>默认按钮</ButtonExt>
      <ButtonExt type="default" ghost theme={theme}>
        默认幽灵
      </ButtonExt>
      <ButtonExt type="link" theme={theme}>
        链接按钮
      </ButtonExt>
      <ButtonExt type="text" theme={theme}>
        文字按钮
      </ButtonExt>
    </Space>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme | undefined>('hermes');

  return (
    <div style={styles.shell}>
      <div style={styles.toolbar}>
        <span style={styles.label}>主题</span>
        <Radio.Group
          optionType="button"
          buttonStyle="solid"
          value={theme ?? 'none'}
          onChange={event => {
            const value = event.target.value as ThemeOption;
            setTheme(value === 'none' ? undefined : value);
          }}
        >
          <Radio.Button value="none">无主题</Radio.Button>
          <Radio.Button value="hermes">hermes</Radio.Button>
          <Radio.Button value="zeus">zeus</Radio.Button>
        </Radio.Group>
      </div>
      <div style={styles.preview}>
        <ButtonGroup theme={theme} />
      </div>
    </div>
  );
}
