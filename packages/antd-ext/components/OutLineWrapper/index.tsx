import type { GlobalToken } from 'antd';
import { Col, Row } from 'antd';
import React, { useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import { usePrefixCls } from '../utils';
import useStyles, { useBaseStyles } from './useStyles';

export interface OutLineWrapperProps {
  /** 展示左侧标签列，不传则只渲染外框 */
  label?: string;
  disabled?: boolean | [boolean, boolean];
  children?: React.ReactNode;
  isRequired?: boolean;
  className?: string;
  /** Extra CSS appended to the outline border block (raw CSS string, no class wrapper) */
  injectStyle?: (prefixCls: string, mtPrefixCls: string, token: GlobalToken) => string;
  /** 主题标识，由父组件通过 useTokenExt() 解析后传入 */
  theme?: Theme;
  /** 扩展 token，由父组件通过 useTokenExt() 解析后传入 */
  tokenExt?: Partial<ThemeColor>;
}

function isOutlineDisabled(disabled: OutLineWrapperProps['disabled']) {
  if (Array.isArray(disabled)) return disabled.some(Boolean);
  return Boolean(disabled);
}

export default React.forwardRef<HTMLDivElement, OutLineWrapperProps>(function OutLineWrapper(
  props,
  ref,
) {
  const { label, children, disabled, injectStyle, isRequired, className, theme, tokenExt } = props;
  const { token, prefixCls, mtPrefixCls } = usePrefixCls();
  const outlineDisabled = isOutlineDisabled(disabled);

  const injectCSS = useMemo(
    () => (injectStyle ? injectStyle(prefixCls, mtPrefixCls, token) : ''),
    [prefixCls, mtPrefixCls, token, injectStyle],
  );

  const { styles: baseStyles, cx } = useBaseStyles({ mtPrefixCls, injectCSS });
  const { styles: themeStyles } = useStyles({ theme, tokenExt: tokenExt ?? {} });

  const rootClass = cx(
    baseStyles.root,
    themeStyles.themeLabel,
    `${prefixCls}-${mtPrefixCls}-outline`,
    outlineDisabled ? `${prefixCls}-${mtPrefixCls}-outline-disabled` : undefined,
    className,
  );

  if (label) {
    return (
      <Row className={rootClass} ref={ref}>
        <Col className={`${prefixCls}-form-item-label`}>
          <label className={isRequired ? `${prefixCls}-form-item-required` : undefined}>
            {label}
          </label>
        </Col>
        <Col
          className={cx(
            `${prefixCls}-form-item-control`,
            `${prefixCls}-${mtPrefixCls}-outline-control`,
          )}
        >
          {children}
        </Col>
      </Row>
    );
  }

  return (
    <div className={rootClass} ref={ref}>
      {children}
    </div>
  );
});
