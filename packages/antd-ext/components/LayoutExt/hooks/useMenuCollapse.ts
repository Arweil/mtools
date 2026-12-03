import type { ItemType } from 'antd/es/menu/interface';
import type { MenuType } from '../types';
import useLatest from './useLatest';
import useMergeState from './useMergeState';

/**
 * 通过层级关系找到最相近的上下级菜单
 */
function findClosestMenuFn(
  findClosestMenu: (path: string, subMenu?: ItemType[]) => ItemType | undefined,
  path: string,
  subMenu?: ItemType[],
): ItemType | undefined {
  const curPathSegments = path?.split('/').slice(1);
  let closestMenu: ItemType | undefined = undefined;
  let maxMatchingSegments = 0;

  subMenu?.forEach(item => {
    const pathSegments = (item?.key as string).split('/').slice(1);

    let matchingSegments = 0;
    while (
      matchingSegments < curPathSegments.length &&
      matchingSegments < pathSegments.length &&
      curPathSegments[matchingSegments] === pathSegments[matchingSegments]
    ) {
      matchingSegments++;
    }

    if (matchingSegments < pathSegments.length) {
      matchingSegments = 0;
    }

    if (matchingSegments > maxMatchingSegments) {
      maxMatchingSegments = matchingSegments;
      closestMenu = item;
    }
  });

  return closestMenu;
}

/**
 * 管理菜单展开项（openKeys）状态，并提供菜单路径查找能力。
 * 返回 openKeys 状态、setOpenKey 公开 API，以及内部使用的路径查找函数。
 */
export function useMenuCollapse(
  originOpenKeys: string[] | undefined,
  collapsed: boolean,
  preprocessMenu: MenuType | undefined,
) {
  const [openKeys, setOpenKeys] = useMergeState<string[]>([], { value: originOpenKeys });

  // 找到最相近的上下级关系菜单（自引用稳定引用）
  const findClosestMenu = useLatest((path: string, subMenu?: ItemType[]): ItemType | undefined =>
    findClosestMenuFn(findClosestMenu, path, subMenu),
  );

  // 通过层级关系查找给定 key 的路径
  const findMenuKeyPathMemo = useLatest((key: string, subMenu?: ItemType[]): string[] => {
    const info = findClosestMenu(key, subMenu);
    const currentKey = info?.key ? `${info.key}` : undefined;

    if (!currentKey) return [];

    if (info && 'children' in info && info.children?.length && currentKey !== key) {
      return [currentKey, ...findMenuKeyPathMemo(key, info.children)];
    }
    return [currentKey];
  });

  // 从菜单树中查找给定 key 的完整路径
  const findKeyPathByMenu = useLatest((key: string): string[] => {
    const path: string[] = [];

    const findPath = (subMenu?: MenuType): MenuType[number] | undefined => {
      if (!subMenu?.length) return;
      for (let i = 0; i < subMenu.length; i++) {
        const item = subMenu[i];
        if (item.key === key) {
          path.unshift(item.key as string);
          return item;
        }
        if ('children' in item) {
          const info = findPath(item.children as MenuType);
          if (info) {
            path.unshift(item.key as string);
            return info;
          }
        }
      }
    };

    findPath(preprocessMenu);
    return path;
  });

  // 优先从菜单树查找路径，找不到则走最近匹配
  const findKeyPath = useLatest((key: string, subMenu?: ItemType[]) => {
    const pathByMenu = findKeyPathByMenu(key);
    return pathByMenu.length ? pathByMenu : findMenuKeyPathMemo(key, subMenu);
  });

  // 侧边菜单展开（展开时追加路径到 openKeys）
  const onMenuOpenChangeMemo = useLatest((key: string, subMenu?: ItemType[]) => {
    const path = findKeyPath(key, subMenu);
    if (path.length && !collapsed) {
      setOpenKeys(pre => Array.from(new Set([...pre, ...path])));
    }
  });

  // 对外暴露的 setOpenKey（收起状态下不执行）
  const setOpenKey = useLatest((key: string | ((keys: string[]) => string[])) => {
    if (!collapsed) {
      setOpenKeys(pre => {
        if (typeof key === 'function') {
          return Array.from(new Set(key(pre)));
        }
        return Array.from(new Set([...pre, key]));
      });
    }
  });

  return {
    openKeys,
    setOpenKeys,
    findKeyPath,
    onMenuOpenChangeMemo,
    setOpenKey,
  };
}
