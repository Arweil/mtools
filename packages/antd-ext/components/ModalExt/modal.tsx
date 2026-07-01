import { Modal } from 'antd';
import { globalConfig } from 'antd/es/config-provider';
import classNames from 'classnames';
import type { Theme } from '../ConfigProviderExt/context';
import { mtPrefixCls } from '../utils/config';
import process from './process';
import { styles } from './styles';
import type { ModalFuncPropsExt } from './types';

export interface ModalFuncPropsExtWithTheme extends ModalFuncPropsExt {
  /** 弹窗主题，不传时默认 'hermes' */
  theme?: Theme;
}

export default function modal(config: ModalFuncPropsExtWithTheme) {
  const { theme = 'hermes', ...restConfig } = config;
  const prefix = globalConfig().getPrefixCls();
  const {
    type = 'confirm',
    content,
    className,
    ...rest
  } = process({ ...restConfig, prefixCls: prefix, mtPrefixCls });

  if (['zeus', 'hermes'].includes(theme)) {
    return Modal[type]({
      icon: null,
      className: classNames(styles(undefined, prefix, undefined), className),
      content,
      ...rest,
    });
  }

  return Modal[type](restConfig);
}
