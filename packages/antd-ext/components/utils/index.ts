import type { ThemeConfig } from 'antd';
import type { ThemeColor } from '../theme/type';
import useMapTheme from './useMapTheme';
import usePrefixCls from './usePrefixCls';

export function mergeTheme(theme: ThemeConfig, customTheme: ThemeConfig) {
  const { token = {}, components = {}, ...restProps } = customTheme;
  const baseComponents = theme.components ?? {};
  return {
    token: {
      ...theme.token,
      ...token,
    },
    components: Object.keys(baseComponents).reduce((pre, cur) => {
      return {
        ...pre,
        [cur]: {
          ...baseComponents[cur as keyof typeof baseComponents],
          ...components[cur as keyof typeof components],
        },
      };
    }, {}),
    ...restProps,
  };
}

export function createHermesTheme(theme: ThemeColor) {
  const {
    colorPrimaryL1,
    colorPrimaryL2,
    colorPrimaryL3,
    colorError,
    colorWarning,
    colorSuccess,
    colorBlackL1,
    colorBlackL2,
    colorBlackL4,
    colorGreyL1,
    colorGreyL3,
    colorGreyL4,
    colorGreyL5,
    colorWhite,
    colorBlackL3,
    colorWeakPrimary,
  } = theme;
  return {
    token: {
      colorPrimary: colorPrimaryL1,
      colorPrimaryHover: colorPrimaryL2,
      colorPrimaryActive: colorPrimaryL3,

      colorError: colorError,
      colorErrorBorderHover: colorError,
      colorWarning: colorWarning,
      colorWarningBorderHover: colorWarning,
      colorSuccess: colorSuccess,
      colorSuccessBorderHover: colorSuccess,

      colorTextDisabled: colorBlackL4,

      colorBgContainerDisabled: colorGreyL3,

      colorBorder: colorGreyL1,
    },
    components: {
      Button: {
        borderRadius: 4,
        colorText: colorBlackL1,
      },
      DatePicker: {
        controlItemBgHover: colorGreyL3,
        colorBgContainerDisabled: colorGreyL5,
        colorText: colorBlackL2,
      },
      Input: {},
      InputNumber: {},
      Select: {
        controlItemBgHover: colorGreyL4,
        controlItemBgActive: colorGreyL4,
        borderRadiusLG: 4,
        borderRadiusSM: 2,
        colorFillSecondary: colorGreyL4,
        colorSplit: colorGreyL4,
      },
      Table: {
        borderRadiusLG: 0,
        controlItemBgActive: colorWhite,
        controlItemBgActiveHover: colorGreyL3,
      },
      Form: {
        itemMarginBottom: 24,
        labelHeight: 30,
        labelColor: colorBlackL3,
      },
      Upload: {},
      Tree: {
        titleHeight: 28,
        nodeHoverBg: colorWeakPrimary,
      },
      Dropdown: {
        controlItemBgHover: colorWeakPrimary,
      },
    },
  } as ThemeConfig;
}

export { useMapTheme, usePrefixCls };
