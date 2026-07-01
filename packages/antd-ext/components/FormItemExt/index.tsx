import type { FormItemProps } from 'antd';
import { ConfigProvider, Form } from 'antd';
import { css } from 'antd-style';
import cls from 'classnames';
import {
  cloneElement,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { AntdExtGlobalContext } from '../ConfigProviderExt/context';
import { useMapTheme } from '../utils';
import useStyles from './useStyles';

export type FormItemExtProps = FormItemProps & { theme?: Theme };

type ChildNodeTypes = 'select' | 'picker' | 'cascader' | 'switch' | 'radio' | 'checkbox' | 'input' | '';

const childElementTypes: ChildNodeTypes[] = [
  'cascader',
  'select',
  'picker',
  'switch',
  'radio',
  'checkbox',
  'input',
];

function BaseFormItemExt(props: FormItemExtProps) {
  const { children, className, ...restProps } = props;

  const { getPrefixCls } = useContext(ConfigProvider.ConfigContext);
  const prefix = useMemo(getPrefixCls, [getPrefixCls]);
  const uuidRef = useRef<string | undefined>(undefined);
  if (!uuidRef.current) {
    uuidRef.current = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }
  const formItemClassName = `form_item_${uuidRef.current}`;
  const [dropdownMatchSelectWidth, setDropdownMatchSelectWidth] = useState<boolean | number>(true);
  const [offsetX, setOffsetX] = useState(0);
  const [childrenType, setChildrenType] = useState<ChildNodeTypes>('');

  const calcPopupPosition = useCallback(() => {
    const formItemElement = document.querySelector(`.${formItemClassName}`);
    if (!formItemElement) return;
    const childFormControlElement = document.querySelector(
      `.${formItemClassName} .${prefix}-form-item-control`,
    );
    const rect = formItemElement.getBoundingClientRect();
    const childFormControlRect = childFormControlElement.getBoundingClientRect();
    const { width } = rect;
    const offset = childFormControlRect.width - width;
    setOffsetX(offset);
    setDropdownMatchSelectWidth(width);
  }, [formItemClassName, prefix]);

  const getChildrenType = useCallback(() => {
    for (const childElementType of childElementTypes) {
      const childElement = document.querySelector(
        `.${formItemClassName} .${prefix}-${childElementType}`,
      );
      if (childElement) {
        setChildrenType(childElementType);
        break;
      }
    }
  }, [formItemClassName, prefix]);

  useEffect(() => {
    if (uuidRef.current) {
      calcPopupPosition();
      getChildrenType();
    }
    window.addEventListener('resize', calcPopupPosition);
    return () => window.removeEventListener('resize', calcPopupPosition);
  }, [calcPopupPosition, getChildrenType]);

  const pickerCss = useMemo(
    () => css`
      .${prefix}-picker-range-arrow {
        margin-left: ${offsetX * -1}px;
      }
    `,
    [offsetX, prefix],
  );

  const renderChildren = () => {
    if (!isValidElement(children)) return null;
    let childProps = { ...children.props, bordered: false };
    if (childrenType === 'select') {
      childProps = { ...childProps, dropdownMatchSelectWidth, dropdownAlign: { offset: [offsetX, 4] } };
    } else if (childrenType === 'picker') {
      childProps = { ...childProps, dropdownAlign: { offset: [offsetX, 4] }, popupClassName: pickerCss };
    } else if (childrenType === 'cascader') {
      childProps = {
        ...childProps,
        dropdownMatchSelectWidth: childProps.dropdownMatchSelectWidth ?? false,
        dropdownAlign: { offset: [offsetX, 4] },
      };
    } else if (childrenType === 'switch' || childrenType === 'checkbox' || childrenType === 'radio') {
      childProps.bordered = undefined;
    }
    return cloneElement(children, childProps);
  };

  const formItemCss = useMemo(
    () => css`
      .${prefix}-form-item-explain {
        margin-left: ${offsetX}px;
      }
    `,
    [offsetX],
  );

  return (
    <Form.Item {...restProps} className={cls(className, formItemClassName, formItemCss)}>
      {renderChildren()}
    </Form.Item>
  );
}

export default function FormItemExt(props: FormItemExtProps) {
  const { className, theme, ...restProps } = props;
  const { themeExt } = useContext(AntdExtGlobalContext);
  const finTheme = theme ?? themeExt;
  if (finTheme === 'default') {
    return <Form.Item className={className} {...restProps} />;
  }
  return <StyledFormItemExt {...{ ...props, theme: finTheme }} />;
}

function StyledFormItemExt(props: FormItemExtProps) {
  const { className, theme, ...restProps } = props;
  const { theme: finTheme, tokenExt, themeConfig } = useMapTheme({ theme });
  const { styles, cx } = useStyles({ theme: finTheme, tokenExt });
  return (
    <ConfigProvider theme={themeConfig}>
      <BaseFormItemExt className={cx(styles.root, className)} theme={finTheme} {...restProps} />
    </ConfigProvider>
  );
}
