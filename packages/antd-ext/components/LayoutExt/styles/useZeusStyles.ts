import { createStyles } from 'antd-style';

const logoBoxHeight = 40;
const triggerHeight = 29;
const headerBg = '#1b2d55';

// ── Layout root styles (static for zeus) ─────────────────────────────────────

export const useZeusLayoutStyles = createStyles(({ css, prefixCls }) => ({
  root: css`
    height: 100vh;

    .${prefixCls}-logoBox {
      display: flex;
      height: ${logoBoxHeight}px;
      background: ${headerBg};
    }

    .${prefixCls}-menuBox {
      height: calc(100vh - ${logoBoxHeight}px - ${triggerHeight}px);
      overflow: auto;

      ::-webkit-scrollbar {
        width: 11px;
        height: 11px;
        background-color: transparent;
      }
      ::-webkit-scrollbar-track {
        background-color: transparent;
      }
      ::-webkit-scrollbar-thumb {
        background-color: rgba(50, 50, 50, 0.6);
        background-clip: content-box;
        border: 2px solid transparent;
        border-radius: 8px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background-color: rgba(50, 50, 50, 0.8);
      }
      ::-webkit-scrollbar-track:hover {
        background-color: rgba(255, 255, 255, 0.5);
      }
    }

    .${prefixCls}-layout-sider-has-trigger {
      padding-bottom: ${triggerHeight}px;
    }

    .${prefixCls}-layout-sider {
      background: radial-gradient(circle at 0% 0%, #e5e5ff, rgb(229, 229, 255, 0) 30%),
        radial-gradient(circle at 0% 100%, #dbdeff, #daefff, rgb(218, 239, 255, 0) 60%) #eef4ff;

      &.${prefixCls}-zeus-sider {
        .${prefixCls}-menu-submenu-popup {
          top: ${logoBoxHeight}px !important;
          height: calc(100% - ${logoBoxHeight}px);

          .${prefixCls}-menu {
            max-width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.3);
            backdrop-filter: blur(20px);
          }
        }
      }
    }

    .${prefixCls}-menu-light {
      background: transparent;
    }

    .${prefixCls}-menu-inline-collapsed {
      .${prefixCls}-menu-item {
        height: 44px !important;
        padding-inline: unset;
      }
      .${prefixCls}-menu-submenu {
        .${prefixCls}-menu-submenu-title {
          height: 44px !important;
          padding-inline: unset !important;
        }
      }

      .${prefixCls}-menu-submenu-selected, .${prefixCls}-menu-item-selected {
        .${prefixCls}-collapsed-menu-item {
          background-color: #fff;
        }
      }
    }

    .${prefixCls}-layout-sider-trigger {
      position: absolute;
      height: 29px;
      color: #666666;
      line-height: 29px;
      background: transparent;
    }

    .${prefixCls}-layout-header {
      height: ${logoBoxHeight}px;
      padding: 0;
      line-height: 40px;
      background: ${headerBg};
      user-select: none;

      .${prefixCls}-menu-light {
        &.${prefixCls}-menu-horizontal {
          > .${prefixCls}-menu-item-active {
            &:not(.${prefixCls}-menu-item-selected) {
              &::after {
                display: none;
                transition: none;
              }
            }
          }

          > .${prefixCls}-menu-item {
            font-size: 14px;
            &::after {
              inset-inline: 24px;
            }
          }
        }
      }
    }

    .${prefixCls}-second-menu {
      user-select: none;

      &.${prefixCls}-menu-inline {
        .${prefixCls}-menu-item {
          margin-block: 0;
        }

        & > li:not(:first-child) {
          margin-top: 4px;
          margin-block-end: 0;
        }

        & > .${prefixCls}-menu-submenu {
          .${prefixCls}-menu-submenu-title {
            margin-block: 0;
          }
        }
      }

      .${prefixCls}-menu-item:not(&.${prefixCls}-menu-item-selected),
      .${prefixCls}-menu-submenu {
        .${prefixCls}-menu-item-icon {
          color: #9aa0a8;
        }
      }

      & > .${prefixCls}-menu-item {
        height: 32px;
        line-height: 32px;
      }

      & > .${prefixCls}-menu-submenu {
        &:not(:first-child) {
          margin-top: 4px;
        }

        .${prefixCls}-menu-submenu-title {
          height: 32px;
          color: #333333;
          font-weight: bold;
          line-height: 32px;
          padding-inline-end: 27px;

          .${prefixCls}-menu-item-icon {
            margin-inline-end: 4px;
          }

          .${prefixCls}-menu-title-content {
            margin-inline-start: 0px;
          }

          .${prefixCls}-menu-submenu-arrow {
            inset-inline-end: 9px;
          }
        }

        .${prefixCls}-menu-sub {
          .${prefixCls}-menu-item {
            height: 28px;
            padding-left: 26px !important;
          }
          .${prefixCls}-menu-item-selected {
            font-weight: bold;
          }
          .${prefixCls}-menu-item-active:not(.${prefixCls}-menu-item-selected) {
            color: inherit;
          }
        }
      }

      & > .${prefixCls}-menu-item {
        color: #333333;
        font-weight: bold;

        &.${prefixCls}-menu-item-selected {
          color: #016eff;
          font-weight: bold;
        }
      }
    }
  `,
}));

// ── Tabbar styles (static) ────────────────────────────────────────────────────

const paddingTop = 4;

export const useZeusTabbarStyles = createStyles(({ css }) => ({
  wrap: css`
    position: relative;
    padding-top: ${paddingTop}px;
    width: 100%;
    height: 100%;
    background-color: #eef4ff;
    font-size: 12px;
    line-height: 18px;
    color: #333333;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
    white-space: nowrap;
  `,
  leftBtn: css`
    position: absolute;
    bottom: 0;
    left: 0;
    height: calc(100% - ${paddingTop}px);
    width: 28px;
    padding-left: 7px;
    z-index: 1;
    cursor: pointer;
    background: linear-gradient(90deg, #eef4ff 70%, rgba(238, 244, 255, 0) 100%);
  `,
  rightBtn: css`
    position: absolute;
    right: 0;
    bottom: 0;
    height: calc(100% - ${paddingTop}px);
    width: 28px;
    padding-right: 7px;
    z-index: 1;
    text-align: right;
    cursor: pointer;
    background: linear-gradient(270deg, #eef4ff 70%, rgba(238, 244, 255, 0) 100%);
  `,
  list: css``,
  tab: css`
    position: relative;
    padding: 7px 16px;
    cursor: pointer;
    user-select: none;
  `,
  tabDivider: css`
    &::after {
      position: absolute;
      top: 50%;
      right: 0;
      display: inline-block;
      width: 1px;
      height: 12px;
      background: #c8ccda;
      transform: translate(100%, -50%);
      content: '';
    }
  `,
  selected: css`
    position: relative;
    background: #d6e5ff;
    font-weight: bold;
    font-size: 12px;
    color: #016eff;
    border-radius: 8px 8px 0px 0px;
    z-index: 1;

    &::after,
    &::before {
      position: absolute;
      bottom: 0;
      width: 8px;
      height: 8px;
      content: '';
    }

    &::after {
      right: -8px;
      z-index: 1;
      background: radial-gradient(at 8px 0px, rgba(238, 244, 255, 0) 8px, rgb(214, 229, 255) 8px);
    }

    &::before {
      left: -8px;
      background: radial-gradient(at 0px 0px, rgba(238, 244, 255, 0) 8px, rgb(214, 229, 255) 8px);
    }

    .tab {
      &::after {
        display: none;
      }
    }
  `,
  tabWrap: css`
    :hover {
      z-index: 0;
      color: #016eff;
      color: #333333;
      font-weight: bold;
      font-weight: unset;
      font-size: 12px;
      background: #d6e5ff;
      background: #dfebff;
      border-radius: 8px 8px 0px 0px;

      &::after {
        right: -8px;
        background: radial-gradient(at 8px 0px, rgba(223, 235, 255, 0) 8px, rgb(223, 235, 255) 8px);
      }

      &::before {
        left: -8px;
        background: radial-gradient(at 0px 0px, rgba(223, 235, 255, 0) 8px, rgb(223, 235, 255) 8px);
      }
    }
  `,
  close: css`
    margin-left: 12px;
    font-size: 10px;
  `,
}));
