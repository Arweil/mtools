import type { Theme } from '@m-tools/antd-ext';
import { DatePickerExt, Radio, Space } from '@m-tools/antd-ext';
import type { CSSProperties } from 'react';
import { useState } from 'react';

type ThemeOption = Theme | 'none';

const styles: Record<string, CSSProperties> = {
  shell: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    width: 420,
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
};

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
      <Space orientation="vertical" size={16} style={{ width: '100%' }}>
        <DatePickerExt outline isRequired label="日期" theme={theme} placeholder="请选择日期" />
        <DatePickerExt.RangePicker outline label="日期范围" theme={theme} />
        <DatePickerExt.MonthPicker outline label="月份" theme={theme} placeholder="请选择月份" />
        <DatePickerExt outline label="禁用" theme={theme} disabled placeholder="请选择日期" />
      </Space>
    </div>
  );
}
