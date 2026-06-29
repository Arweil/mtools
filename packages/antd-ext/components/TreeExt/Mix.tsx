import { ConfigProvider, Tree } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import type { TreeExtProps } from './TreeExt';
import TreeExt from './TreeExt';
import useStyles from './useStyles';

const { DirectoryTree, TreeNode } = Tree;

export interface TreeExtMixinProps extends TreeExtProps {
  theme?: Theme;
}

export default function Mixin(props: TreeExtMixinProps) {
  const { className, theme, ...restProps } = props;
  const { themeConfig, tokenExt, theme: customTheme } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: customTheme, tokenExt });

  return (
    <ConfigProvider theme={themeConfig}>
      <TreeExt className={cx(styles.root, className)} {...restProps} />
    </ConfigProvider>
  );
}

Mixin.DirectoryTree = DirectoryTree;
Mixin.TreeNode = TreeNode;
