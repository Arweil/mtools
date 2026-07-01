import { EllipsisOutlined } from '@ant-design/icons';
import type { DropDownProps, TreeDataNode, TreeProps } from 'antd';
import { ConfigProvider, Dropdown, Row, Tree } from 'antd';
import classNames from 'classnames';
import React, { useMemo, useRef } from 'react';
import ButtonExt from '../ButtonExt';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import { usePrefixCls } from '../utils';
import useStyles from './useStyles';

const { DirectoryTree, TreeNode } = Tree;

export interface TreeExtProps extends TreeProps {
  treeData: TreeDataNodeExt[];
  getNodeMore?: (tdn: TreeDataNode) => DropDownProps | void;
  theme?: Theme;
}

export type TreeDataNodeExt = TreeDataNode;

function dfs(t: TreeDataNode[], visitFn: (tdn: TreeDataNode) => void) {
  function _createTree(node: TreeDataNode) {
    const newNode = { ...node };
    visitFn(newNode);
    if (Array.isArray(node.children)) {
      newNode.children = node.children.map(child => _createTree(child));
    }
    return newNode;
  }
  return t.map(node => _createTree(node));
}

export default function TreeExt(props: TreeExtProps) {
  const { prefixCls, mtPrefixCls } = usePrefixCls();
  const treeRef = useRef(null);
  const {
    className,
    blockNode = true,
    showIcon = true,
    showLine,
    children,
    treeData,
    getNodeMore,
    theme,
    ...restProps
  } = props;

  const { themeConfig, tokenExt, theme: customTheme } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: customTheme, tokenExt });

  const _treeData = useMemo(() => {
    if (!getNodeMore) {
      return treeData;
    }
    if (typeof getNodeMore !== 'function') {
      console.warn('[warn]: getNodeMore should be a function');
      return treeData;
    }
    return dfs(treeData, tdn => {
      const nodeMore = getNodeMore(tdn);
      if (!nodeMore) return;
      const { menu, ...rest } = nodeMore;
      const ddProps = {
        getPopupContainer: () => treeRef.current,
        trigger: ['click'] as 'click'[],
        arrow: { pointAtCenter: true },
        ...rest,
        menu,
      };
      tdn.title = (
        <Row justify={'space-between'} align="middle">
          {typeof tdn.title === 'function' ? tdn.title(tdn) : tdn.title}
          <Dropdown {...ddProps}>
            <ButtonExt
              className={prefixCls + '-more-btn'}
              onClick={e => e.stopPropagation()}
              size="small"
              type="text"
            >
              <EllipsisOutlined />
            </ButtonExt>
          </Dropdown>
        </Row>
      );
    });
  }, [treeData, prefixCls, getNodeMore]);

  const treeClassName = classNames(showLine ? '' : 'not-showline', blockNode ? 'is-blockNode' : '');

  return (
    <ConfigProvider theme={themeConfig}>
      <div ref={treeRef} className={cx(styles.root, className)}>
        <Tree
          showIcon={showIcon}
          showLine={showLine}
          blockNode={blockNode}
          className={treeClassName}
          treeData={_treeData}
          {...restProps}
        >
          {children}
        </Tree>
      </div>
    </ConfigProvider>
  );
}

TreeExt.DirectoryTree = DirectoryTree;
TreeExt.TreeNode = TreeNode;
