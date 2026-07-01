import { notification } from 'antd';
import { globalConfig } from 'antd/es/config-provider';
import type { ArgsProps } from 'antd/es/notification';
import type { GlobalConfigProps, NotificationConfig } from 'antd/es/notification/interface';
import classNames from 'classnames';
import type { MouseEventHandler } from 'react';
import React from 'react';
import error from '../assets/img/error.svg';
import info from '../assets/img/info.svg';
import success from '../assets/img/success.svg';
import warning from '../assets/img/warning.svg';
import ButtonExt from '../ButtonExt';
import type { Theme } from '../ConfigProviderExt/context';
import { styles } from './styles';

interface ArgsPropsExt extends ArgsProps {
  /** 消息主题，不传时默认 'hermes' */
  theme?: Theme;
  needBtn?: boolean;
}

function BtnIKnow(props: { onClick?: MouseEventHandler }) {
  const { onClick } = props;
  return (
    <ButtonExt type="link" style={{ padding: 0, fontSize: 12, height: 22 }} onClick={onClick}>
      我知道了
    </ButtonExt>
  );
}

const notificationExt = (() => {
  let key = 0;

  const api = (notificationInst: any, type: 'success' | 'error' | 'info' | 'warning' | 'open') => {
    return (config: ArgsPropsExt) => {
      const { theme = 'hermes', btn, needBtn, className, ...restProps } = config;
      // 取 antd 原生 prefixCls 用于样式注入
      const prefix = globalConfig().getPrefixCls();

      const icon = {
        success: <img className="icon" src={success} />,
        error: <img className="icon" src={error} />,
        info: <img className="icon" src={info} />,
        warning: <img className="icon" src={warning} />,
      }[type];

      const hasBtn = needBtn || btn !== undefined;

      const baseConfig = {
        hermes: {
          icon,
          closeIcon: null,
          className: classNames(className, styles(prefix), {
            'not-description': !restProps.description,
          }),
          style: { width: hasBtn ? 360 : 300 },
          duration: hasBtn ? 0 : 3,
          btn: ((k: number) =>
            btn !== undefined ? (
              btn
            ) : needBtn ? (
              <BtnIKnow onClick={() => notificationInst.destroy(`${k}`)} />
            ) : undefined)(key),
        },
        zeus: {
          icon,
          closeIcon: null,
          className: classNames(className, styles(prefix), {
            'not-description': !restProps.description,
          }),
          style: { width: hasBtn ? 360 : 300 },
          duration: hasBtn ? 0 : 3,
          btn: ((k: number) =>
            btn !== undefined ? (
              btn
            ) : needBtn ? (
              <BtnIKnow onClick={() => notificationInst.destroy(`${k}`)} />
            ) : undefined)(key),
        },
        default: {},
      }[theme];

      notificationInst[type]({
        key: `${key++}`,
        ...baseConfig,
        ...restProps,
      });
    };
  };

  return {
    success: api(notification, 'success'),
    error: api(notification, 'error'),
    info: api(notification, 'info'),
    warning: api(notification, 'warning'),
    open: api(notification, 'open'),
    destroy: (k?: string) => notification.destroy(k),
    useNotification: (notificationConfig?: NotificationConfig) => {
      const [apiNotification, contextHolder] = notification.useNotification(notificationConfig);

      const instance = {
        success: api(apiNotification, 'success'),
        error: api(apiNotification, 'error'),
        info: api(apiNotification, 'info'),
        warning: api(apiNotification, 'warning'),
        open: api(apiNotification, 'open'),
        destroy: (k?: React.Key) => apiNotification.destroy(k),
      };

      return [instance, contextHolder] as readonly [
        typeof instance,
        React.ReactElement<any, string | React.JSXElementConstructor<any>>,
      ];
    },
    config: (config: GlobalConfigProps) => {
      notification.config(config);
    },
  };
})();

export default notificationExt;
