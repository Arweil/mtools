import type { Theme } from '@m-tools/antd-ext';
import { ConfigProviderExt, NumericInput, Radio } from '@m-tools/antd-ext';
import type { CSSProperties } from 'react';
import { useState } from 'react';

type ThemeValue = Theme | 'none';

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

export default function Outline() {
  const [theme, setTheme] = useState<Theme | undefined>('hermes');
  const [value, setValue] = useState<string>();

  return (
    <div style={styles.shell}>
      <div style={styles.toolbar}>
        <span style={styles.label}>主题</span>
        <Radio.Group
          optionType="button"
          buttonStyle="solid"
          value={theme ?? 'none'}
          onChange={event => {
            const v = event.target.value as ThemeValue;
            setTheme(v === 'none' ? undefined : v);
          }}
        >
          <Radio.Button value="none">无主题</Radio.Button>
          <Radio.Button value="hermes">hermes</Radio.Button>
          <Radio.Button value="zeus">zeus</Radio.Button>
        </Radio.Group>
      </div>
      <ConfigProviderExt themeExt={theme}>
        <div style={styles.preview}>
          <NumericInput
            outline
            label="金额"
            isRequired
            needThousandths
            precision={2}
            value={value}
            onChange={setValue}
            placeholder="请输入金额"
          />
        </div>
      </ConfigProviderExt>
    </div>
  );
}
