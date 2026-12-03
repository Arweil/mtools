import type { Theme } from '@m-tools/antd-ext';
import { Radio, RangeNumberExt } from '@m-tools/antd-ext';
import type { CSSProperties } from 'react';
import { useState } from 'react';

type ThemeOption = Theme | 'none';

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
  row: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    maxWidth: 360,
  },
};

export default function App() {
  const [themeOpt, setThemeOpt] = useState<ThemeOption>('hermes');
  const theme = themeOpt === 'none' ? undefined : (themeOpt as Theme);

  return (
    <div style={styles.shell}>
      <div style={styles.toolbar}>
        <span style={styles.label}>主题</span>
        <Radio.Group
          optionType="button"
          buttonStyle="solid"
          value={themeOpt}
          onChange={event => setThemeOpt(event.target.value as ThemeOption)}
        >
          <Radio.Button value="none">无主题</Radio.Button>
          <Radio.Button value="hermes">hermes</Radio.Button>
          <Radio.Button value="zeus">zeus</Radio.Button>
        </Radio.Group>
      </div>
      <div style={styles.row}>
        <RangeNumberExt theme={theme} outline label="数量范围" placeholder={['最小值', '最大值']} />
        <RangeNumberExt
          theme={theme}
          outline
          label="禁用状态"
          placeholder={['最小值', '最大值']}
          disabled
        />
      </div>
    </div>
  );
}
