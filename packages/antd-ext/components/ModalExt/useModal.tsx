import { Modal } from 'antd';
import { usePrefixCls } from '../utils';
import useTokenExt from '../utils/useTokenExt';
import processModalConfig from './process';
import type { HookAPIExt, ModalFuncPropsExt, ModalReturnType } from './types';
import useStyles from './useStyles';

export default function useModal(): [HookAPIExt, ModalReturnType[1]] {
  const [api, contextHolder] = Modal.useModal();
  const { theme, tokenExt } = useTokenExt();
  const { styles: modalStyles, cx } = useStyles({ theme, tokenExt });
  const { prefixCls, mtPrefixCls } = usePrefixCls();

  const modal = (config: ModalFuncPropsExt) => {
    if (theme) {
      const {
        type = 'confirm',
        content,
        className,
        ...rest
      } = processModalConfig({ ...config, prefixCls, mtPrefixCls });

      return api[type]({
        icon: null,
        className: cx(modalStyles.root, className),
        content,
        ...rest,
      });
    }

    return api[config.type || 'confirm'](config);
  };

  const fn: HookAPIExt = {
    confirm: config => modal(config),
    error: config => modal({ ...config, type: 'error' }),
    info: config => modal({ ...config, type: 'info' }),
    success: config => modal({ ...config, type: 'success' }),
    warning: config => modal({ ...config, type: 'warning' }),
  };

  return [fn, contextHolder];
}
