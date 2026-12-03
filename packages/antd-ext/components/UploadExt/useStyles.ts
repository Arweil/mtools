import { createStyles } from 'antd-style';
import type { ThemeColor } from '../theme/type';

const useStyles = createStyles(
  ({ css, prefixCls, token }, { tokenExt }: { tokenExt: Partial<ThemeColor> }) => ({
    pictureCard: css`
      &.${prefixCls}-upload-wrapper.mt-upload-picture-card-wrapper {
        color: ${tokenExt.colorBlackL2 || token.colorTextSecondary};

        .${prefixCls}-upload-list-picture-card {
          .${prefixCls}-upload.${prefixCls}-upload-select {
            width: 100%;
            height: 64px;
            background-color: ${tokenExt.colorGreyL7 || token.colorFillAlter};
            border: 1px dashed ${tokenExt.colorGreyL1} !important;
            border-radius: 4px;
            &:hover {
              border-color: ${tokenExt.colorPrimaryL1} !important;
            }
          }

          .${prefixCls}-upload-list-item-container {
            display: block;
            width: 100%;
            height: 64px;
            padding: 16px 20px;
            background-color: ${tokenExt.colorGreyL7 || token.colorFillAlter};
            border-radius: 4px;

            .mt-upload-list-item {
              &.status-uploading {
                color: ${tokenExt.colorBlackL3 || token.colorTextSecondary};
                .${prefixCls}-progress {
                  margin: 0;
                  text-align: center;
                }
              }
              &.status-error {
                color: ${tokenExt.colorError || token.colorError};
              }
              .mt-upload-file-icon {
                width: 32px;
                height: 32px;
                margin-right: 5px;
                img {
                  width: 100%;
                  height: 100%;
                  object-fit: contain;
                }
              }
            }
          }
        }
      }
    `,
  }),
);

export default useStyles;
