import type { MenuItemType } from 'antd/es/menu/interface';
import type { MenuType } from '../types';

/**
 * 从导航菜单数据中提取顶层导航项
 */
export function getNavbar(menu: MenuType): MenuItemType[] {
  return (
    menu?.reduce<MenuItemType[]>((prev, item) => {
      if (item && typeof item === 'object' && 'key' in item && 'label' in item && item.key) {
        return [...prev, { key: item.key, label: item.label }];
      }
      return prev;
    }, []) || []
  );
}

/**
 * 从菜单树中获取指定导航 key 对应的子菜单
 */
export function getMenu(menu: MenuType | undefined, key: string): MenuType | undefined {
  if (!menu) return undefined;
  const info = menu.find(
    item => item && typeof item === 'object' && 'key' in item && item.key === key,
  );
  if (!info || typeof info !== 'object') return undefined;
  return 'children' in info && Array.isArray(info.children) && info.children.length > 0
    ? info.children
    : undefined;
}

/**
 * 递归查找指定 key 的菜单项信息
 */
export function findMenuInfo(key: string, menu?: MenuType): MenuType[number] | undefined {
  if (!menu) return undefined;
  for (const item of menu) {
    if (!item || typeof item !== 'object') continue;
    if ('key' in item && item.key === key) return item;
    if ('children' in item && Array.isArray(item.children)) {
      const info = findMenuInfo(key, item.children);
      if (info) return info;
    }
  }
  return undefined;
}

/**
 * 过滤菜单中的指定属性（深拷贝）
 */
export function filterAttr(
  menu: MenuType | undefined,
  key: string | string[],
): MenuType | undefined {
  const filter = (subMenu: MenuType | undefined): MenuType | undefined => {
    if (!subMenu) return undefined;
    return subMenu
      .map(item => {
        if (!item || typeof item !== 'object') return item;
        const newItem = { ...item };
        if (Array.isArray(key)) {
          key.forEach(k => {
            if (k in newItem) delete newItem[k as keyof typeof newItem];
          });
        } else {
          if (key in newItem) delete newItem[key as keyof typeof newItem];
        }
        if ('children' in item && Array.isArray(item.children)) {
          newItem.children = filter(item.children);
        }
        return newItem;
      })
      .filter(Boolean);
  };

  return filter(menu);
}
