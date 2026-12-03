import { ButtonExt, message } from '@m-tools/antd-ext';
import { useCallback } from 'react';

export default function App() {
  const handleClick = useCallback(async () => {
    await new Promise<void>(resolve => {
      setTimeout(resolve, 1000);
    });
    message.success('操作成功');
  }, []);

  return (
    <ButtonExt type="primary" isAsyncClick onClick={handleClick}>
      异步提交
    </ButtonExt>
  );
}
