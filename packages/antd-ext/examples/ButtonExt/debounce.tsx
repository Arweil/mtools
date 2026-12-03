import { ButtonExt, message, Space } from '@m-tools/antd-ext';
import { useCallback } from 'react';

export default function App() {
  const handleClick = useCallback(() => {
    message.info('点击触发');
  }, []);

  return (
    <Space wrap>
      <ButtonExt debounce onClick={handleClick}>
        默认 300ms
      </ButtonExt>
      <ButtonExt debounce={500} onClick={handleClick}>
        自定义 500ms
      </ButtonExt>
    </Space>
  );
}
