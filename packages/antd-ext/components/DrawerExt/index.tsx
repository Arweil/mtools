import type { DrawerProps, GetProp } from 'antd';
import { Drawer, Space } from 'antd';
import { useLocale } from 'antd/es/locale';
import type { ButtonExtProps } from '../ButtonExt';
import ButtonExt from '../ButtonExt';
import type { Theme } from '../ConfigProviderExt/context';
import { CloseOutlined } from '../icon';
import { mergeSemanticStyles } from '../utils';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

type DrawerStyles = NonNullable<GetProp<DrawerProps, 'styles', 'Return'>>;
type DrawerActionButtonProps = Omit<ButtonExtProps, 'onClick'>;

interface _DrawerExtProps extends DrawerProps {
  cancelText?: string;
  cancelButtonProps?: DrawerActionButtonProps;
  okText?: string;
  okButtonProps?: DrawerActionButtonProps;
  onOk?: () => void;
  theme?: Theme;
}

export type DrawerExtProps = _DrawerExtProps;

export default function DrawerExt(props: DrawerExtProps) {
  const [localModal] = useLocale('Modal');

  const {
    cancelText,
    cancelButtonProps,
    onClose,
    okText,
    okButtonProps,
    onOk = () => undefined,
    extra,
    rootClassName,
    theme,
    styles,
    ...drawerProps
  } = props;

  const { themeConfig, tokenExt, theme: customTheme } = useTokenExt(theme);
  const { styles: stylesCx, cx } = useStyles({ theme: customTheme, tokenExt });

  const defaultStyles: DrawerStyles = customTheme
    ? {
        header: {
          background: tokenExt.colorGreyL6,
        },
        footer: {
          height: 64,
        },
      }
    : {};

  return renderWithTheme(
    theme,
    themeConfig,
    <Drawer
      footer={
        <div className={stylesCx.footerActions}>
          <Space size={8}>
            <ButtonExt isAsyncClick {...cancelButtonProps} onClick={event => onClose?.(event)}>
              {cancelText || localModal.cancelText}
            </ButtonExt>
            <ButtonExt isAsyncClick debounce type="primary" {...okButtonProps} onClick={onOk}>
              {okText || localModal.okText}
            </ButtonExt>
          </Space>
        </div>
      }
      extra={
        <div>
          {extra}
          <CloseOutlined className={stylesCx.close} onClick={event => onClose?.(event)} />
        </div>
      }
      {...drawerProps}
      styles={mergeSemanticStyles(defaultStyles, styles)}
      rootClassName={cx(stylesCx.root, rootClassName)}
      onClose={onClose}
      closable={false}
    />,
  );
}
