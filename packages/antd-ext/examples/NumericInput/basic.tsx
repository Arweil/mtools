import { NumericInput } from '@m-tools/antd-ext';
import { useState } from 'react';

export default function Basic() {
  const [thousandths, setThousandths] = useState<string>();
  const [autoFix, setAutoFix] = useState<string>();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 360 }}>
      <div>
        <p>千分位 + 小数精度</p>
        <NumericInput
          needThousandths
          precision={2}
          value={thousandths}
          onChange={setThousandths}
          placeholder="请输入金额"
        />
        <p style={{ margin: '4px 0 0', color: '#888', fontSize: 12 }}>值：{thousandths ?? '-'}</p>
      </div>
      <div>
        <p>失焦自动补齐小数位（autoFix）</p>
        <NumericInput
          precision={2}
          autoFix
          value={autoFix}
          onChange={setAutoFix}
          placeholder="输入 1.2 后失焦"
        />
        <p style={{ margin: '4px 0 0', color: '#888', fontSize: 12 }}>值：{autoFix ?? '-'}</p>
      </div>
    </div>
  );
}
