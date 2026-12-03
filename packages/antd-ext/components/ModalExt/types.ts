import type { Modal, ModalFuncProps, ModalProps } from 'antd';
import type { HookAPI } from 'antd/es/modal/useModal';

export type ModalReturnType = ReturnType<(typeof Modal)['useModal']>;
export type ModalExtType = 'info' | 'success' | 'error' | 'warning' | 'confirm';

export interface ModalExtProps extends ModalProps {
  backgroundImg?: React.ReactNode;
  icon?: React.ReactNode;
}

export interface ModalFuncPropsExt extends ModalFuncProps {
  type?: ModalExtType;
  backgroundImg?: React.ReactNode;
}

export interface HookAPIExt extends Omit<HookAPI, 'confirm'> {
  confirm: (config: ModalFuncPropsExt) => ReturnType<HookAPI['confirm']>;
}
