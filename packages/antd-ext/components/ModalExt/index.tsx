import { Modal } from 'antd';
import { usePrefixCls } from '../utils';
import useTokenExt from '../utils/useTokenExt';
import processModalConfig from './process';
import type { ModalExtProps } from './types';
import useModal from './useModal';
import useStyles from './useStyles';

export default function ModalExt(props: ModalExtProps) {
  const { theme, tokenExt } = useTokenExt();
  const { styles: modalStyles, cx } = useStyles({ theme, tokenExt });
  const { prefixCls, mtPrefixCls } = usePrefixCls();

  if (!theme) {
    const { backgroundImg, icon, ...modalProps } = props;
    void backgroundImg;
    void icon;

    return <Modal {...modalProps} />;
  }

  const { children, ...restProps } = props;
  const { content, className, styles, ...modalProps } = processModalConfig({
    ...restProps,
    content: children,
    prefixCls,
    mtPrefixCls,
  });
  const mergedStyles: ModalExtProps['styles'] =
    typeof styles === 'function'
      ? info => {
          const resolvedStyles = styles(info);

          return {
            ...resolvedStyles,
            body: { ...resolvedStyles?.body, position: 'unset' },
          };
        }
      : { ...styles, body: { ...styles?.body, position: 'unset' } };

  return (
    <Modal {...modalProps} className={cx(modalStyles.root, className)} styles={mergedStyles}>
      {content}
    </Modal>
  );
}

ModalExt.useModal = useModal;

export * from './types';
