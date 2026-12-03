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

interface StaticActionsProps {
  theme?: Theme;
}

const StaticActions = ({ theme }: StaticActionsProps) => {
  const [modal, contextHolder] = ModalExt.useModal();

  return (
    <>
      {contextHolder}
      <div style={styles.preview}>
        <Space>
          <Button
            onClick={() =>
              modal.confirm({
                title: theme ? `${theme} 静态主题弹窗` : '无主题静态弹窗',
                content: theme
                  ? 'modal 由 ModalExt.useModal() 创建，可以读取当前 ConfigProviderExt themeExt。'
                  : '未设置 themeExt 时，静态方法回退到 antd 原生 method 行为。',
                icon: <img src={icon} alt="" />,
                backgroundImg: <img src={backgroundImg} alt="" />,
                okText: '确认',
                cancelText: '取消',
              })
            }
          >
            静态方法触发
          </Button>
        </Space>
      </div>
    </>
  );
};

export default function App() {
  const [theme, setTheme] = useState<Theme | undefined>('zeus');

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
        <StaticActions theme={theme} />
      </ConfigProviderExt>
    </div>
  );
}
