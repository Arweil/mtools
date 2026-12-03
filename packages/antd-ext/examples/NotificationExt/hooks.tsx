import type { Theme } from '@m-tools/antd-ext';
import { Button, ConfigProviderExt, notificationExt, Radio, Space } from '@m-tools/antd-ext';
import type { CSSProperties } from 'react';
import { useState } from 'react';

type ThemeValue = Theme | 'none';
type NotificationType = 'success' | 'info' | 'warning' | 'error' | 'open';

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

function NotificationDemo({ theme }: { theme?: Theme }) {
  const [api, contextHolder] = notificationExt.useNotification();

  const openNotification = (type: NotificationType) => {
    api[type]({
      message: theme ? `${theme} ${type} 通知` : `无主题 ${type} 通知`,
      description: theme
        ? '设置 themeExt 后，当前通知类型会使用 antd-ext 主题外壳。'
        : '未设置 themeExt 时，通知回退到 antd 原生样式。',
    });
  };

  const openWithButton = () => {
    api.success({
      message: '操作成功',
      description: '传入 needBtn 后会展示默认确认按钮。',
      needBtn: true,
    });
  };

  return (
    <>
      {contextHolder}
      <Space wrap>
        <Button onClick={() => openNotification('success')}>Success</Button>
        <Button onClick={() => openNotification('info')}>Info</Button>
        <Button onClick={() => openNotification('warning')}>Warning</Button>
        <Button onClick={() => openNotification('error')}>Error</Button>
        <Button onClick={() => openNotification('open')}>Open</Button>
        <Button onClick={openWithButton}>带确认按钮</Button>
      </Space>
    </>
  );
}

export default function ThemeDemo() {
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
      <ConfigProviderExt themeExt={theme} prefixCls="test">
        <div style={styles.preview}>
          <NotificationDemo theme={theme} />
        </div>
      </ConfigProviderExt>
    </div>
  );
}
