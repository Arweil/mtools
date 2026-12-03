import type { Theme } from '@m-tools/antd-ext';
import { ButtonExt, DrawerExt, Radio, Space } from '@m-tools/antd-ext';
import type { CSSProperties } from 'react';
import { useCallback, useState } from 'react';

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
  body: {
    color: '#4b5563',
    lineHeight: '22px',
  },
};

export default function App() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme | undefined>('hermes');

  const onOk = useCallback(async () => {
    setOpen(false);
  }, []);

  const onClose = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <div style={styles.shell}>
      <div style={styles.toolbar}>
        <ButtonExt onClick={() => setOpen(true)} theme={theme}>
          打开抽屉
        </ButtonExt>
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
      <DrawerExt
        title="抽屉标题"
        open={open}
        theme={theme}
        okText="保存"
        cancelText="返回"
        onOk={onOk}
        onClose={onClose}
      >
        <Space orientation="vertical" size={8} style={{ width: '100%' }}>
          <div style={styles.body}>DrawerExt 默认提供底部取消、确认按钮。</div>
          <div style={styles.body}>关闭图标、遮罩关闭和取消按钮会统一触发 onClose。</div>
        </Space>
      </DrawerExt>
    </div>
  );
}
