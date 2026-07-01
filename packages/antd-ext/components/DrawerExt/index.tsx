import type { DrawerProps } from 'antd';
import { ConfigProvider, Drawer, Space } from 'antd';
import { useLocale } from 'antd/es/locale';
import React, { useMemo } from 'react';
import ButtonExt from '../ButtonExt';
import type { ButtonExtProps } from '../ButtonExt';
import { CloseOutlined } from '../icon';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import { usePrefixCls } from '../utils';
import useStyles from './useStyles';

interface _DrawerExtProps extends DrawerProps {
  cancelText?: string;
  cancelButtonProps?: ButtonExtProps;
  okText?: string;
  okButtonProps?: ButtonExtProps;
  onCancel?: () => void;
  onOk?: () => void;
  footerStyle?: React.CSSProperties;
  theme?: Theme;
}

export type DrawerExtProps = Omit<_DrawerExtProps, 'onClose'>;

export default function DrawerExt(props: DrawerExtProps) {
  const [localModal] = useLocale('Modal');

  const {
    cancelText,
    cancelButtonProps,
    onCancel = () => undefined,
    okText,
    okButtonProps,
    onOk = () => undefined,
    children,
    extra,
    footerStyle,
    className,
    theme,
    headerStyle,
    styles,
    ...restProps
  } = props;

  const { prefixCls, mtPrefixCls } = usePrefixCls();
  const { themeConfig, tokenExt, theme: customTheme } = useMapTheme({ theme });
  const { styles: stylesCx, cx } = useStyles({ theme: customTheme, tokenExt });

  // styles prop in antd v6 can be object or function; normalize to object for merging
  const stylesObj = typeof styles === 'function' ? {} : styles ?? {};

  const formattedHeaderStyle = useMemo(() => {
    return {
      hermes: {
        background: tokenExt.colorGreyL6,
        ...headerStyle,
        ...stylesObj.header,
      },
      zeus: {
        background: tokenExt.colorGreyL6,
        ...headerStyle,
        ...stylesObj.header,
      },
      default: {},
    }[customTheme];
  }, [customTheme, headerStyle, tokenExt.colorGreyL6, stylesObj]);

  const formattedFooterStyle = useMemo(() => {
    return {
      hermes: {
        height: 64,
        ...footerStyle,
        ...stylesObj.footer,
      },
      zeus: {
        height: 64,
        ...footerStyle,
        ...stylesObj.footer,
      },
      default: {},
    }[customTheme];
  }, [customTheme, footerStyle, stylesObj]);

  const buttonProps = useMemo(() => {
    return {
      okButtonProps: {
        ...okButtonProps,
        theme: (okButtonProps && okButtonProps.theme) || customTheme,
      },
      cancelButtonProps: {
        ...cancelButtonProps,
        theme: (cancelButtonProps && cancelButtonProps?.theme) || customTheme,
      },
    };
  }, [okButtonProps, cancelButtonProps, customTheme]);

  const mergedStyles: DrawerProps['styles'] = {
    ...stylesObj,
    header: formattedHeaderStyle,
    footer: formattedFooterStyle,
  };

  return (
    <ConfigProvider theme={themeConfig}>
      <Drawer
        footer={
          <div style={{ textAlign: 'right' }}>
            <Space size={8}>
              <ButtonExt isAsyncClick {...buttonProps.cancelButtonProps} onClick={onCancel}>
                {cancelText || localModal.cancelText}
              </ButtonExt>
              <ButtonExt isAsyncClick debounce type="primary" {...buttonProps.okButtonProps} onClick={onOk}>
                {okText || localModal.okText}
              </ButtonExt>
            </Space>
          </div>
        }
        extra={
          <div>
            {extra}
            <CloseOutlined
              className={`${prefixCls}-${mtPrefixCls}-drawer-close`}
              onClick={onCancel}
            />
          </div>
        }
        styles={mergedStyles}
        rootClassName={cx(stylesCx.root, className)}
        {...restProps}
        onClose={onCancel}
        closable={false}
      >
        {children}
      </Drawer>
    </ConfigProvider>
  );
}
