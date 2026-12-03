import type { MenuType } from '../types';
import { filterAttr, getMenu } from './useMenuTree';

/**
 * 根据当前导航 key，过滤并返回对应的二级菜单列表。
 * 同时处理分组（needMenuGroup）和 navigationMode 属性过滤。
 */
export function resolveMenuByNav(
  selected: string,
  preprocessMenu: MenuType | undefined,
  hasNavbar: boolean | undefined,
  needMenuGroup: boolean,
): MenuType | undefined {
  if (!preprocessMenu?.length) return undefined;

  const filterMenu = filterAttr(preprocessMenu, 'navigationMode');
  let newMenu = hasNavbar ? getMenu(filterMenu, selected) : filterMenu;

  newMenu = newMenu
    ?.map(itm => {
      if (!itm || typeof itm !== 'object') return itm;
      return {
        ...itm,
        type: needMenuGroup ? 'group' : undefined,
      };
    })
    .filter(Boolean) as MenuType;

  return newMenu;
}

/**
 * 查找第一个叶子菜单（没有 children 的项）
 */
export function findLeafMenu(subMenu?: MenuType): MenuType[number] | undefined {
  if (!subMenu?.length) return undefined;
  const first = subMenu[0];
  if (!first || typeof first !== 'object') return undefined;
  if ('children' in first && Array.isArray(first.children) && first.children.length > 0) {
    return findLeafMenu(first.children);
  }
  return first;
}
