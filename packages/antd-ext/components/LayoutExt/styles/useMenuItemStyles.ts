import { createStyles } from 'antd-style';

const useMenuItemStyles = createStyles(({ css }) => ({
  menuItem: css`
    width: 54px;
    height: 100%;
    padding: 6px 5px;
    line-height: 0;
  `,
  icon: css`
    .anticon {
      color: #9aa0a8;
      line-height: 0 !important;
    }
  `,
  label: css`
    font-size: 11px;
    color: #333333;
    line-height: 16px;
    font-weight: 400;
  `,
}));

export default useMenuItemStyles;
