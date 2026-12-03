import type { Theme } from '@m-tools/antd-ext';
import { Button, ConfigProviderExt, ModalExt, Radio, Space } from '@m-tools/antd-ext';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import backgroundImg from './background.png';
import icon from './icon.png';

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

interface ThemeActionsProps {
  theme?: Theme;
}

const ThemeActions = ({ theme }: ThemeActionsProps) => {
  const [open, setOpen] = useState(false);

  const title = theme ? `${theme} 主题弹窗` : '无主题弹窗';

  return (
    <>
      <Space>
        <Button onClick={() => setOpen(true)}>打开弹窗</Button>
      </Space>
      <ModalExt
        open={open}
        title={title}
        backgroundImg={<img src={backgroundImg} alt="" />}
        icon={<img src={icon} alt="" />}
        okText="确认"
        cancelText="取消"
        onCancel={() => setOpen(false)}
        onOk={() => setOpen(false)}
      >
        {theme
          ? '设置 themeExt 后，icon 和 backgroundImg 会进入 ModalExt 扩展结构。'
          : '未设置 themeExt 时，icon 和 backgroundImg 不进入 ModalExt 扩展结构。'}
      </ModalExt>
    </>
  );
};

const ThemeDemo = () => {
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
            const value = event.target.value as ThemeValue;
            setTheme(value === 'none' ? undefined : value);
          }}
        >
          <Radio.Button value="none">无主题</Radio.Button>
          <Radio.Button value="hermes">hermes</Radio.Button>
          <Radio.Button value="zeus">zeus</Radio.Button>
        </Radio.Group>
      </div>
      <ConfigProviderExt themeExt={theme}>
        <div style={styles.preview}>
          <ThemeActions theme={theme} />
        </div>
      </ConfigProviderExt>
    </div>
  );
};

export default ThemeDemo;
