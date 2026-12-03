import { MoreOutlined } from '@ant-design/icons';
import type { Theme, TreeDataNodeExt } from '@m-tools/antd-ext';
import { Radio, TreeExt } from '@m-tools/antd-ext';
import type { MenuProps } from 'antd';
import type { CSSProperties } from 'react';
import { useState } from 'react';

type ThemeOption = Theme | 'none';
type MenuClickInfo = Parameters<NonNullable<MenuProps['onClick']>>[0];

const styles: Record<string, CSSProperties> = {
  shell: { display: 'flex', flexDirection: 'column', gap: 16 },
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
  label: { color: '#4b5563', fontSize: 14, lineHeight: '22px' },
  tree: { maxWidth: 480 },
};

const treeData: TreeDataNodeExt[] = [
  {
    title: 'parent 0',
    key: '0-0',
    children: [
      { title: 'leaf 0-0', key: '0-0-0' },
      { title: 'leaf 0-1（禁用）', key: '0-0-1', disabled: true },
    ],
  },
  { title: 'parent 1', key: '1-0', children: [] },
];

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
          onChange={e => setThemeOpt(e.target.value as ThemeOption)}
        >
          <Radio.Button value="none">无主题</Radio.Button>
          <Radio.Button value="hermes">hermes</Radio.Button>
          <Radio.Button value="zeus">zeus</Radio.Button>
        </Radio.Group>
      </div>
      <div style={styles.tree}>
        <TreeExt
          theme={theme}
          treeData={treeData}
          defaultExpandAll
          nodeMoreIcon={<MoreOutlined />}
          getNodeMore={tdn => {
            const { key: nodeKey, children } = tdn;
            // 仅 0-0 分支节点展示更多操作
            if (!String(nodeKey).startsWith('0-0')) return;
            const isLeaf = !children || children.length === 0;
            const onMenuClick = ({ key: menuKey, domEvent }: MenuClickInfo) => {
              domEvent.stopPropagation();
              console.log(menuKey);
            };
            return [
              { key: 'add', label: '新增', onClick: onMenuClick },
              { key: 'edit', label: '编辑', onClick: onMenuClick },
              ...(isLeaf ? [{ key: 'delete', label: '删除', onClick: onMenuClick }] : []),
            ];
          }}
        />
      </div>
    </div>
  );
}
