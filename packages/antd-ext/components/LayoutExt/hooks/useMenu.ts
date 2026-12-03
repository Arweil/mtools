import type { MenuItemType } from 'antd/es/menu/interface';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import useDebounceFn from '../../utils/useDebounceFn';
import type {
  IBaseMenuInfo,
  LayoutHistoryListener,
  LayoutLocation,
  LayoutProps,
  MenuType,
  SelectInfo,
  Tabbar,
} from '../types';
import useLatest from './useLatest';
import { useMenuCollapse } from './useMenuCollapse';
import { findLeafMenu, resolveMenuByNav } from './useMenuSearch';
import { findMenuInfo, getNavbar } from './useMenuTree';
import useMergeState from './useMergeState';

interface UseMenuReturn {
  navbar: MenuItemType[] | undefined;
  selectedNav: string[];
  onSelectedNav: (info: { key: string }) => void;
  activeNav: (key: string) => void;
  menu: MenuType | undefined;
  openKeys: string[];
  selectedMenu: string[];
  onSelectedMenu: (info: { key: string }, subMenu?: MenuType) => void;
  onMenuOpenChange: (keys: string[]) => void;
  activeMenu: (key: string) => void;
  tabbar: Tabbar[];
  selectedTabbar: string | undefined;
  onSelectTarbar: (key: string) => void;
  addTab: (info: string | { key?: string; label: string }) => void;
  removeTab: (key?: string) => void;
  setOpenKey: (key: string | ((keys: string[]) => string[])) => void;
}

function resolveLocation(
  locationLike?: Parameters<LayoutHistoryListener>[0],
): LayoutLocation | undefined {
  if (isLayoutLocation(locationLike)) return locationLike;
  if (typeof locationLike !== 'object' || locationLike === null || !('location' in locationLike)) {
    return undefined;
  }

  const { location: historyLocation } = locationLike as { location?: unknown };
  return isLayoutLocation(historyLocation) ? historyLocation : undefined;
}

function isLayoutLocation(value: unknown): value is LayoutLocation {
  return (
    typeof value === 'object' &&
    value !== null &&
    'pathname' in value &&
    typeof (value as { pathname?: unknown }).pathname === 'string'
  );
}

function useMenu(data: LayoutProps, collapsed: boolean): UseMenuReturn {
  const {
    autoSelectFirstMenuOnNavbar,
    menu: originMenu,
    openKeys: originOpenKeys,
    onSelect = () => undefined,
    onTabClick,
    onTabRemove,
    selectedKeys,
    setOpenKeys: setOriginOpenKeys,
    setSelectedKeys: setOriginSelectedKeys,
    tabActive,
    tabs,
    history,
    needMenuGroup = true,
    hasNavbar,
  } = data;

  // 预加工菜单，兼容老版本 layout 数据类型
  const preprocessMenu = useMemo((): MenuType | undefined => {
    function recursive(menu?: MenuType | IBaseMenuInfo[]): MenuType | undefined {
      if (!menu || menu.length === 0) return undefined;
      return menu
        .map(item => {
          if (!item || typeof item !== 'object') return item;
          const newItem: any = { ...item };
          if ('url' in item && item.url) newItem.key = item.url;
          if ('name' in item && item.name) newItem.label = item.name;
          if ('children' in item && Array.isArray(item.children)) {
            newItem.children = recursive(item.children);
          }
          return newItem;
        })
        .filter(Boolean) as MenuType;
    }
    return recursive(originMenu);
  }, [originMenu]);

  // ── Navbar state ─────────────────────────────────────────────────────────────
  const [navbar, setNavbar] = useState<MenuItemType[]>();
  const [selectedNav, setSelectedNav] = useMergeState<string[]>([]);

  // ── Menu state ───────────────────────────────────────────────────────────────
  const [menu, setMenu] = useState<MenuType>();
  const [selectedMenu, setSelectedMenu] = useMergeState<string[]>([], { value: selectedKeys });

  // ── Tabbar state ─────────────────────────────────────────────────────────────
  const originTabbar = useMemo<Tabbar[] | undefined>(
    () => tabs?.map(item => ({ key: `${item.code}`, label: item.label })),
    [tabs],
  );
  const [tabbar, setTabbar] = useMergeState<Tabbar[]>([], { value: originTabbar });
  const [selectedTabbar, setSelectedTabbar] = useMergeState<string | undefined>(undefined, {
    value: tabActive ? `${tabActive}` : undefined,
  });

  const selectLogicRunning = useRef(false);
  const historyRef = useRef(history);

  // ── Callbacks (stable refs) ───────────────────────────────────────────────────
  const onSelectMemo = useDebounceFn(onSelect, 500);
  const onTabClickMeno = useLatest(onTabClick);
  const onTabRemoveMeno = useLatest(onTabRemove);
  const setOriginOpenKeysMemo = useLatest(setOriginOpenKeys);
  const setOriginSelectedKeysMemo = useLatest(setOriginSelectedKeys);
  const getActiveKey = useLatest((locationLike?: Parameters<LayoutHistoryListener>[0]) => {
    const currentLocation =
      resolveLocation(locationLike) ??
      historyRef.current?.location ??
      (typeof window !== 'undefined' ? window.location : undefined);

    if (!currentLocation) return '';
    return `${currentLocation.pathname}${currentLocation.search ?? ''}`;
  });

  // ── useMenuCollapse: openKeys + path finders ────────────────────────────────
  const { openKeys, setOpenKeys, findKeyPath, onMenuOpenChangeMemo, setOpenKey } = useMenuCollapse(
    originOpenKeys,
    collapsed,
    preprocessMenu,
  );

  // ── Navigation callback (from useMenuSearch) ─────────────────────────────────
  const onNavChangeMemo = useLatest((selected: string) => {
    if (!selected) return;
    if (!preprocessMenu?.length) return;

    const navKey = findKeyPath(selected, preprocessMenu)?.[0];
    const firstItem = preprocessMenu[0];
    const fallbackKey =
      firstItem && typeof firstItem === 'object' && 'key' in firstItem ? firstItem.key : undefined;

    if (!navKey && !fallbackKey) return;
    const navKeyStr = String(navKey ?? fallbackKey);

    const newMenu = resolveMenuByNav(navKeyStr, preprocessMenu, hasNavbar, needMenuGroup);
    if (navKeyStr !== selectedNav[0]) setSelectedNav([navKeyStr]);
    if (newMenu !== menu) setMenu(newMenu);
    return newMenu;
  });

  // ── Tabbar callback ───────────────────────────────────────────────────────────
  const onTabbarChangeMemo = useLatest((info?: string | { key?: string; label: string }) => {
    const selected = typeof info === 'string' ? info : info?.key ?? getActiveKey();
    if (!selected) return;
    setTabbar(prev => {
      const index = prev.findIndex(item => item.key === selected);
      const item = findMenuInfo(selected, preprocessMenu);
      const label =
        typeof info === 'object'
          ? info.label
          : item && typeof item === 'object' && 'label' in item
          ? String(item.label ?? '')
          : '';
      if (!label) return prev;

      const tab = { key: selected, label };
      if (index > -1) {
        prev.splice(index, 1, tab);
        return [...prev];
      }
      return [...prev, tab];
    });
    if (selected !== selectedTabbar) setSelectedTabbar(selected);
  });

  // ── Menu selection ────────────────────────────────────────────────────────────
  const onSelectedMenu = useLatest((info: SelectInfo | { key: string }, subMenu?: MenuType) => {
    selectLogicRunning.current = true;
    const { key } = info;
    const selected = findKeyPath(key, subMenu || menu).slice(-1);
    setSelectedMenu(selected);

    const menuItem = findMenuInfo(key, preprocessMenu);
    const navigationMode =
      menuItem && typeof menuItem === 'object' && 'navigationMode' in menuItem
        ? menuItem.navigationMode
        : undefined;

    onSelectMemo?.({ key });

    if (navigationMode === 'open') {
      window.open(key);
    } else {
      const tabInfo = tabbar.find(item => item.key === key);
      onTabbarChangeMemo(tabInfo ? tabInfo : key);
      setOriginSelectedKeysMemo?.([key]);
      if (historyRef.current && navigationMode !== 'none') {
        historyRef.current.push(key);
      }
    }

    selectLogicRunning.current = false;
  });

  const isNotUpdateTabbar = useLatest((key: string) => key === selectedTabbar);

  // ── Tabbar selection ──────────────────────────────────────────────────────────
  const onSelectTarbar = useLatest((key: string) => {
    if (!isNotUpdateTabbar(key)) {
      onTabClickMeno?.(key);
      const sMenu = onNavChangeMemo(key);
      onSelectedMenu({ key }, sMenu);
      onMenuOpenChangeMemo(key, sMenu);
    }
  });

  // ── openKeys change handler (exposed to Menu component) ───────────────────────
  const onMenuOpenChange = useCallback(
    (keys: string[]) => {
      setOpenKeys(keys);
      setOriginOpenKeysMemo?.(keys);
    },
    [setOpenKeys, setOriginOpenKeysMemo],
  );

  // ── Public API ────────────────────────────────────────────────────────────────
  const activeNav = useCallback(
    (key: string) => {
      onNavChangeMemo(key);
    },
    [onNavChangeMemo],
  );

  const activeMenu = useCallback(
    (key: string) => {
      const sMenu = onNavChangeMemo(key);
      setTimeout(() => {
        const keys = findKeyPath(key, sMenu);
        setSelectedMenu(keys);
        onMenuOpenChange(keys);
        setOriginSelectedKeysMemo?.(keys.slice(-1));
      }, 0);
    },
    [onNavChangeMemo, setSelectedMenu, findKeyPath, onMenuOpenChange, setOriginSelectedKeysMemo],
  );

  const addTab = useCallback(
    (info: string | { key?: string; label: string }) => {
      onTabbarChangeMemo(info);
    },
    [onTabbarChangeMemo],
  );

  const removeTab = useLatest((key?: string) => {
    if (key) {
      setTabbar(prev => {
        if (selectedTabbar === key) {
          const index = prev.findIndex(({ key: k }) => k === key);
          const newSelectedTabbar = prev[index - 1]?.key ?? prev[index + 1]?.key;
          setSelectedTabbar(newSelectedTabbar);
          activeMenu(newSelectedTabbar);
          onSelectMemo?.({ key: newSelectedTabbar });
        }
        return prev.filter(({ key: k }) => k !== key);
      });
      onTabRemoveMeno?.(key);
    } else {
      setTabbar([]);
      setSelectedTabbar('');
    }
  });

  // ── Navigation selection ──────────────────────────────────────────────────────
  const findLeafMenuMemo = useLatest(findLeafMenu);

  const onSelectedNav = useCallback(
    (info: { key: string }) => {
      const { key } = info;
      const newMenu = onNavChangeMemo(key);
      if (autoSelectFirstMenuOnNavbar) {
        const first = findLeafMenuMemo(newMenu);
        if (first && typeof first === 'object' && 'key' in first && first.key) {
          const firstKey = String(first.key);
          activeMenu(firstKey);
          addTab(firstKey);
          onSelectMemo?.({ key: firstKey });
        }
      }
    },
    [
      onNavChangeMemo,
      findLeafMenuMemo,
      activeMenu,
      addTab,
      onSelectMemo,
      autoSelectFirstMenuOnNavbar,
    ],
  );

  // ── Tabbar label sync (when menu changes) ────────────────────────────────────
  const updateTabbar = useLatest(() => {
    if (!tabbar.length) return;
    const newTabbar: Tabbar[] = tabbar.map(item => {
      const menuItem = findMenuInfo(item.key, preprocessMenu);
      const label =
        menuItem && typeof menuItem === 'object' && 'label' in menuItem
          ? String(menuItem.label || '')
          : item.label;
      return { ...item, label };
    });
    setTabbar(newTabbar);
  });

  // ── Effects ───────────────────────────────────────────────────────────────────
  useEffect(() => {
    historyRef.current = history;
  }, [history]);

  useEffect(() => {
    if (preprocessMenu && preprocessMenu.length > 0) {
      const newNavbar = getNavbar(preprocessMenu);
      setNavbar(newNavbar);
      updateTabbar();
      const activeKey = getActiveKey();
      if (activeKey) {
        activeMenu(activeKey);
        addTab(activeKey);
      }
    }
  }, [activeMenu, addTab, getActiveKey, updateTabbar, preprocessMenu]);

  useEffect(() => {
    const callback: LayoutHistoryListener = locationLike => {
      if (selectLogicRunning.current) return;
      const key = getActiveKey(locationLike);
      if (!key) return;
      addTab(key);
      activeMenu(key);
    };
    const onPopState = () => callback();

    const innerHistory = historyRef.current;
    let unlisten = null;

    if (innerHistory?.listen) {
      unlisten = innerHistory.listen(callback);
    } else {
      window.addEventListener('popstate', onPopState);
    }

    return () => {
      if (innerHistory?.listen) {
        unlisten?.();
      } else {
        window.removeEventListener('popstate', onPopState);
      }
    };
  }, [activeMenu, addTab, getActiveKey]);

  return {
    navbar,
    selectedNav,
    onSelectedNav,
    activeNav,
    menu,
    openKeys,
    selectedMenu,
    onSelectedMenu,
    onMenuOpenChange,
    activeMenu,
    tabbar,
    selectedTabbar,
    onSelectTarbar,
    addTab,
    removeTab,
    setOpenKey,
  };
}

export default useMenu;
