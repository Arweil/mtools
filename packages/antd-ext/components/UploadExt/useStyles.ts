import { createStyles } from 'antd-style';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls }, { tokenExt }: { theme: Theme; tokenExt: Partial<ThemeColor> }) => ({
    root: css`
      .${prefixCls}-upload.${prefixCls}-upload-select {
        width: 72px !important;
        height: 72px !important;
        background: ${tokenExt.colorGreyL3} !important;
        border: 1px dashed ${tokenExt.colorGreyL1} !important;
        border-radius: 4px !important;
        &:hover {
          border-color: ${tokenExt.colorPrimaryL1} !important;
        }
      }
      .${prefixCls}-upload-list-item-container {
        width: 72px !important;
        height: 72px !important;
      }
      .${prefixCls}-upload-list-item {
        padding: 0 !important;
        overflow: hidden;
        border-radius: 4px !important;
        &::before {
          width: 100% !important;
          height: 100% !important;
        }
      }
      .${prefixCls}-upload-list.${prefixCls}-upload-list-picture-card {
        .${prefixCls}-upload-list-item-error {
          border-color: ${tokenExt.colorError} !important;
        }
      }
      .${prefixCls}-upload-list-picture-card-container {
        width: 72px !important;
        height: 72px !important;
      }
    `,
  }),
);

export default useStyles;
