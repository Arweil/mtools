import { EllipsisOutlined } from '@ant-design/icons';
import type { DropDownProps, MenuProps, TreeDataNode, TreeProps } from 'antd';
import { Button, Dropdown, Row, Tree } from 'antd';
import { useState, type ReactNode } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { usePrefixCls } from '../utils';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

const { DirectoryTree, TreeNode } = Tree;

export interface TreeExtProps<TreeDataType extends TreeDataNodeExt = TreeDataNodeExt>
  extends TreeProps<TreeDataType> {
  getNodeMore?: (tdn: TreeDataType) => MenuProps['items'] | undefined;
  nodeMoreIcon?: ReactNode;
  theme?: Theme;
}

export type TreeDataNodeExt = TreeDataNode;

export default function TreeExt<TreeDataType extends TreeDataNodeExt = TreeDataNodeExt>(
  props: TreeExtProps<TreeDataType>,
) {
  const { prefixCls, mtPrefixCls } = usePrefixCls();
  const {
    className,
    blockNode = true,
    showIcon = true,
    showLine,
    children,
    treeData,
    getNodeMore,
    nodeMoreIcon,
    theme,
    titleRender,
    ...restProps
  } = props;

  const { themeConfig, tokenExt } = useTokenExt(theme);
  const { styles, cx } = useStyles({ tokenExt });

  const moreCls = `${prefixCls}-${mtPrefixCls}-tree-more`;
  const moreOpenCls = `${prefixCls}-${mtPrefixCls}-tree-more-open`;
  // 菜单打开时锁定到对应节点：more 按钮保持显示、节点保持 hover 高亮，
  // 鼠标移入下拉菜单时仍能识别菜单归属。
  const [openKey, setOpenKey] = useState<React.Key | null>(null);

  // getNodeMore 存在时占用 titleRender 渲染「原 title + 更多按钮」，不再克隆/侵入 treeData；
  // 否则透传消费者传入的 titleRender。二者互斥，同时传时 getNodeMore 优先。
  // more 按钮用 antd Button（forwardRef）而非 ButtonExt，因为 Dropdown trigger 必须能转发 ref，
  // 否则 rc-trigger 拿不到 trigger DOM，popup 定位与点击外部关闭判断都会失效。
  const innerTitleRender: TreeProps<TreeDataType>['titleRender'] = node => {
    const items = getNodeMore?.(node);
    const title = typeof node.title === 'function' ? node.title(node) : node.title;
    if (!items || !items.length) {
      return <>{title}</>;
    }
    const isOpen = openKey === node.key;
    const ddProps: DropDownProps = {
      trigger: ['click'],
      arrow: { pointAtCenter: true },
      menu: { items },
      open: isOpen,
      onOpenChange: (open: boolean) => setOpenKey(open ? node.key : null),
    };
    return (
      <Row justify="space-between" align="middle">
        {title}
        <Dropdown {...ddProps}>
          <Button
            className={cx(moreCls, isOpen && moreOpenCls)}
            onClick={e => e.stopPropagation()}
            size="small"
            type="text"
            disabled={node.disabled}
          >
            {nodeMoreIcon ?? <EllipsisOutlined />}
          </Button>
        </Dropdown>
      </Row>
    );
  };

  const mergedTitleRender = getNodeMore ? innerTitleRender : titleRender;
  const treeDataProps = treeData ? { treeData } : {};

  return renderWithTheme(
    theme,
    themeConfig,
    <div className={cx(styles.root, className)}>
      <Tree
        showIcon={showIcon}
        showLine={showLine}
        blockNode={blockNode}
        titleRender={mergedTitleRender}
        {...treeDataProps}
        {...restProps}
      >
        {children}
      </Tree>
    </div>,
  );
}

TreeExt.DirectoryTree = DirectoryTree;
TreeExt.TreeNode = TreeNode;
