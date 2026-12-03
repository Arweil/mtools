import { ICONMAP } from './config';
import type { ModalExtProps, ModalExtType, ModalFuncPropsExt } from './types';

type ProcessProps = (ModalExtProps | ModalFuncPropsExt) & {
  prefixCls: string;
  mtPrefixCls: string;
  content?: React.ReactNode;
};

/**
 * config配置的加工函数
 * @param config
 * @returns
 */
export default function processModalConfig<T extends ProcessProps>(config: T) {
  const { icon, title, content, backgroundImg, prefixCls, mtPrefixCls, ...rest } = config;
  const type: ModalExtType = 'type' in config && config.type ? config.type : 'confirm';

  const _content = (
    <>
      {backgroundImg && (
        <div className={`${prefixCls}-${mtPrefixCls}-background-img`}>{backgroundImg}</div>
      )}
      <div style={{ position: 'relative' }}>
        {icon === undefined
          ? ICONMAP[type] && (
              <img className={`${prefixCls}-${mtPrefixCls}-icon`} src={ICONMAP[type]} />
            )
          : icon}
        <div className={`${prefixCls}-${mtPrefixCls}-title`}>{title}</div>
        {content && <div className={`${prefixCls}-${mtPrefixCls}-content`}>{content}</div>}
      </div>
    </>
  );

  return {
    ...rest,
    type,
    content: _content,
  } as Omit<T, 'icon' | 'title' | 'backgroundImg' | 'prefixCls' | 'mtPrefixCls'> & {
    type: ModalExtType;
    content: React.ReactNode;
  };
}
