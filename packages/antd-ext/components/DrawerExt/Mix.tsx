import type { DrawerProps } from 'antd';
import { ConfigProvider } from 'antd';
import { useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import useMapTheme from '../utils/useMapTheme';
import type { DrawerExtProps } from './DrawerExt';
import DrawerExt from './DrawerExt';
import useStyles from './useStyles';

export interface DrawerExtMixinProps extends DrawerExtProps {
  theme?: Theme;
}

export default function Mixin(props: DrawerExtMixinProps) {
  const {
    className,
    theme,
    headerStyle,
    footerStyle,
    styles,
    okButtonProps,
    cancelButtonProps,
    ...restProps
  } = props;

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
      <DrawerExt
        {...buttonProps}
        {...restProps}
        styles={mergedStyles}
        rootClassName={cx(stylesCx.root, className)}
      />
    </ConfigProvider>
  );
}
