import { notification } from 'antd';
import type { ArgsProps } from 'antd/es/notification';
import type {
  GlobalConfigProps,
  NotificationConfig,
  NotificationInstance,
} from 'antd/es/notification/interface';
import type { MouseEventHandler } from 'react';
import React from 'react';
import error from '../assets/img/error.svg';
import info from '../assets/img/info.svg';
import success from '../assets/img/success.svg';
import warning from '../assets/img/warning.svg';
import ButtonExt from '../ButtonExt';
import type { Theme } from '../ConfigProviderExt/context';
import useTokenExt from '../utils/useTokenExt';
import useStyles from './useStyles';

export interface ArgsPropsExt extends ArgsProps {
  /** 局部覆盖消息主题；不传时使用 useNotification 所在上下文主题或 antd 原生样式 */
  theme?: Theme;
  needBtn?: boolean;
}

function BtnIKnow(props: { theme?: Theme; onClick?: MouseEventHandler }) {
  const { theme, onClick } = props;
  return (
    <ButtonExt
      type="link"
      theme={theme}
      style={{ padding: 0, fontSize: 12, height: 22 }}
      onClick={onClick}
    >
      我知道了
    </ButtonExt>
  );
}

const ICONS: Partial<Record<NotificationType, React.ReactNode>> = {
  success: <img className="icon" src={success} />,
  error: <img className="icon" src={error} />,
  info: <img className="icon" src={info} />,
  warning: <img className="icon" src={warning} />,
};

export type NotificationType = 'success' | 'error' | 'info' | 'warning' | 'open';
export type NotificationExtInstance = {
  [Type in NotificationType]: (config: ArgsPropsExt) => void;
} & {
  destroy: (key?: React.Key) => void;
};

export type NotificationExtApi = {
  destroy: (key?: React.Key) => void;
  useNotification: (
    notificationConfig?: NotificationConfig,
  ) => readonly [NotificationExtInstance, React.ReactElement];
  config: (config: GlobalConfigProps) => void;
};

const notificationExt = (() => {
  let key = 0;

  const createNotificationApi = (
    notificationInst: NotificationInstance,
    type: NotificationType,
    themedClassName: string,
    defaultTheme?: Theme,
  ) => {
    return (config: ArgsPropsExt) => {
      const {
        theme = defaultTheme,
        actions,
        needBtn,
        className: customClassName,
        ...restProps
      } = config;
      const noticeKey = restProps.key ?? `${key++}`;

      const mergedActions =
        actions ??
        (needBtn ? (
          <BtnIKnow theme={theme} onClick={() => notificationInst.destroy(noticeKey)} />
        ) : undefined);

      const actionConfig =
        mergedActions !== undefined ? { duration: 0, actions: mergedActions } : {};

      const themedConfig = theme
        ? {
            ...(ICONS[type] ? { icon: ICONS[type] } : {}),
            closeIcon: null,
            className: [
              customClassName,
              themedClassName,
              !restProps.description && 'not-description',
            ]
              .filter(Boolean)
              .join(' '),
            style: { width: mergedActions !== undefined ? 360 : 300 },
            duration: mergedActions !== undefined ? 0 : 3,
          }
        : {
            ...(customClassName ? { className: customClassName } : {}),
          };

      notificationInst[type]({
        key: noticeKey,
        ...themedConfig,
        ...actionConfig,
        ...restProps,
      });
    };
  };

  return {
    destroy: (k?: React.Key) => notification.destroy(k),
    useNotification: (notificationConfig?: NotificationConfig) => {
      const [apiNotification, contextHolder] = notification.useNotification(notificationConfig);
      const { theme } = useTokenExt();
      const { styles } = useStyles();

      const instance = {
        success: createNotificationApi(apiNotification, 'success', styles.root, theme),
        error: createNotificationApi(apiNotification, 'error', styles.root, theme),
        info: createNotificationApi(apiNotification, 'info', styles.root, theme),
        warning: createNotificationApi(apiNotification, 'warning', styles.root, theme),
        open: createNotificationApi(apiNotification, 'open', styles.root, theme),
        destroy: (k?: React.Key) => apiNotification.destroy(k),
      };

      return [instance, contextHolder] as readonly [NotificationExtInstance, React.ReactElement];
    },
    config: (config: GlobalConfigProps) => {
      notification.config(config);
    },
  } satisfies NotificationExtApi;
})();

export default notificationExt;
