import type { ModalProps } from 'antd';
import { Modal } from 'antd';
import React from 'react';
import modal from './modal';
import type { ModalFuncPropsExtWithTheme } from './modal';
import type { ModalFuncPropsExt } from './types';
import useModal from './useModal';

export default function ModalExt(props: ModalProps) {
  return <Modal {...props} />;
}

ModalExt.useModal = useModal;
ModalExt.confirm = modal;
ModalExt.info = function (config: ModalFuncPropsExtWithTheme) {
  return modal({ ...config, type: 'info' });
};
ModalExt.success = function (config: ModalFuncPropsExtWithTheme) {
  return modal({ ...config, type: 'success' });
};
ModalExt.warning = function (config: ModalFuncPropsExtWithTheme) {
  return modal({ ...config, type: 'warning' });
};
ModalExt.error = function (config: ModalFuncPropsExtWithTheme) {
  return modal({ ...config, type: 'error' });
};

export * from './types';
