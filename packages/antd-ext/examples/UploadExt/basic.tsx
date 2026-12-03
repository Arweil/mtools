import type { Theme, UploadExtProps } from '@m-tools/antd-ext';
import { Radio, Space, UploadExt } from '@m-tools/antd-ext';
import { useState } from 'react';

export default function App() {
  const [theme, setTheme] = useState<Theme | undefined>('hermes');
  const [fileList, setFileList] = useState<UploadExtProps['fileList']>([
    {
      uid: '-1',
      name: 'image.png',
      status: 'done',
      url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    },
    {
      uid: '-2',
      name: 'report.docx',
      status: 'done',
      url: 'https://example.com/report.docx',
    },
    {
      uid: '-3',
      name: 'spec.pdf',
      status: 'done',
      url: 'https://example.com/spec.pdf',
    },
    {
      uid: '-4',
      name: 'script.sh',
      status: 'done',
      url: 'https://example.com/script.sh',
    },
    {
      uid: '-5',
      name: 'broken.png',
      status: 'error',
    },
    {
      uid: '-6',
      name: 'uploading.png',
      status: 'uploading',
      percent: 50,
    },
  ]);

  return (
    <Space orientation="vertical" size={16} style={{ width: '100%' }}>
      <Radio.Group
        value={theme ?? 'none'}
        buttonStyle="solid"
        onChange={e => setTheme(e.target.value === 'none' ? undefined : e.target.value)}
      >
        <Radio.Button value="none">无主题</Radio.Button>
        <Radio.Button value="hermes">hermes</Radio.Button>
        <Radio.Button value="zeus">zeus</Radio.Button>
      </Radio.Group>
      <UploadExt
        theme={theme}
        fileList={fileList}
        onChange={({ fileList: newFileList }) => setFileList(newFileList)}
      />
    </Space>
  );
}
