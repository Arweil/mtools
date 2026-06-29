import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      .${prefixCls}-table-thead > tr > th,
      .${prefixCls}-table-thead > tr > td {
        padding: 9px 16px;
        color: ${tokenExt.colorBlackL2};
        font-weight: 400;
        background: ${tokenExt.colorGreyL3};
        &::before {
          background-color: ${tokenExt.colorGreyL1} !important;
        }
      }
      .${prefixCls}-table-tbody > tr > td {
        padding: 12px 16px;
        color: ${tokenExt.colorBlackL1};
      }
      .${prefixCls}-table-tbody > tr.${prefixCls}-table-row:hover > td,
      .${prefixCls}-table-tbody > tr > td.${prefixCls}-table-cell-row-hover {
        background: ${tokenExt.colorGreyL3};
      }
      .${prefixCls}-table-tbody > tr.${prefixCls}-table-row-selected > td {
        background: ${tokenExt.colorWeakPrimary};
      }
      .${prefixCls}-table-tbody > tr.${prefixCls}-table-row-selected:hover > td {
        background: ${tokenExt.colorGreyL3};
      }
      .${prefixCls}-pagination {
        .${prefixCls}-pagination-item-active {
          background: ${tokenExt.colorPrimaryL1};
          border-color: ${tokenExt.colorPrimaryL1};
          a {
            color: ${tokenExt.colorWhite};
          }
        }
        .${prefixCls}-pagination-item:not(.${prefixCls}-pagination-item-active) {
          a {
            color: ${tokenExt.colorBlackL1};
          }
        }
        .${prefixCls}-pagination-item-link {
          color: ${tokenExt.colorBlackL2};
        }
        .${prefixCls}-select-selector {
          color: ${tokenExt.colorBlackL1};
        }
        .${prefixCls}-select-arrow {
          color: ${tokenExt.colorBlackL2};
        }
        span.${prefixCls}-pagination-options-quick-jumper {
          color: ${tokenExt.colorBlackL2};
          input {
            color: ${tokenExt.colorBlackL1};
            border-color: ${tokenExt.colorGreyL1};
          }
        }
      }
      .${prefixCls}-table-column-sort {
        background: none;
      }
      a {
        color: ${tokenExt.colorPrimaryL1};
        &:hover {
          color: ${tokenExt.colorPrimaryL2};
        }
        &:active {
          color: ${tokenExt.colorPrimaryL3};
        }
        &.disabled,
        &[disabled] {
          color: ${tokenExt.colorBlackL4};
        }
      }
    `,
  }),
);

export default useStyles;
