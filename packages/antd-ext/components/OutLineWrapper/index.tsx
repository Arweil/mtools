import { css as emotionCss } from '@emotion/css';
import type { GlobalToken } from 'antd';
import { Col, Row } from 'antd';
import { createStyles } from 'antd-style';
import classNames from 'classnames';
import React, { useMemo } from 'react';
import type { ThemeColor } from '../theme/type';
import { useMapTheme, usePrefixCls } from '../utils';

export interface OutLineWrapperProps {
  /** 展示左侧标签列，不传则只渲染外框 */
  label?: string;
  disabled?: boolean | [boolean, boolean];
  children?: React.ReactNode;
  isRequired?: boolean;
  className?: string;
  ref?: React.MutableRefObject<HTMLDivElement>;
  injectStyle?: (prefixCls: string, mtPrefixCls: string, token: GlobalToken) => string;
}

const baseStyle = (
  prefixCls: string,
  mtPrefixCls: string,
  token: GlobalToken,
  injectStyle?: (prefixCls: string, mtPrefixCls: string, token: GlobalToken) => string,
) => emotionCss`
  border: 1px solid ${token.colorBorder};
  border-radius: 4px;
  padding-left: 13px;

  .${prefixCls}-form-item-label {
    min-width: 70px;
    height: 30px;
    text-align: right;
    > label {
      height: 30px;
      line-height: 30px;
      &::after {
        position: relative;
        content: ':';
        margin-block: 0;
        margin-inline-start: 2px;
        margin-inline-end: 8px;
      }
    }
  }

  .${prefixCls}-${mtPrefixCls}-outline-control {
    flex: 1 1 0;
  }

  &:focus-within:not(.${prefixCls}-${mtPrefixCls}-outline-disabled) {
    border: 1px solid ${token.colorPrimaryActive};
  }

  &:hover:not(.${prefixCls}-${mtPrefixCls}-outline-disabled) {
    border: 1px solid ${token.colorPrimaryHover};
  }

  &.${prefixCls}-${mtPrefixCls}-outline-disabled {
    background-color: ${token.colorBgContainerDisabled};
    .ant-form-item-label {
      & > label {
        color: ${token.colorTextDisabled};
      }
    }
  }

  ${injectStyle ? injectStyle(prefixCls, mtPrefixCls, token) : ''}
`;

export const OutLineWrapperBase = React.forwardRef(
  (props: OutLineWrapperProps, ref: React.RefObject<HTMLDivElement>) => {
    const { label, children, disabled, injectStyle, isRequired, className } = props;
    const { token, prefixCls, mtPrefixCls } = usePrefixCls();
    const customClassName = useMemo(
      () => baseStyle(prefixCls, mtPrefixCls, token, injectStyle),
      [prefixCls, mtPrefixCls, token, injectStyle],
    );

    const rootClass = classNames(
      customClassName,
      `${prefixCls}-${mtPrefixCls}-outline`,
      disabled ? `${prefixCls}-${mtPrefixCls}-outline-disabled` : undefined,
      className,
    );

    if (label) {
      return (
        <Row className={rootClass} ref={ref}>
          <Col className={`${prefixCls}-form-item-label`}>
            <label
              className={classNames(isRequired ? `${prefixCls}-form-item-required` : undefined)}
            >
              {label}
            </label>
          </Col>
          <Col
            className={classNames(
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
  },
);

const useOutLineWrapperStyles = createStyles(
  ({ css, prefixCls }, tokenExt: Partial<ThemeColor>) => ({
    themeLabel: css`
      .${prefixCls}-form-item-label {
        > label {
          color: ${tokenExt.colorBlackL3};
        }
      }
    `,
  }),
);

export default React.forwardRef(function OutLineWrapper(
  props: OutLineWrapperProps,
  ref: React.RefObject<HTMLDivElement>,
) {
  const { className, ...restProps } = props;
  const { tokenExt } = useMapTheme({});
  const { styles: themeStyles, cx } = useOutLineWrapperStyles(tokenExt);

  return (
    <OutLineWrapperBase className={cx(themeStyles.themeLabel, className)} ref={ref} {...restProps} />
  );
});
