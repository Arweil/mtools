import type { ThemeConfig } from 'antd';
import type { Theme } from '../ConfigProviderExt/context';
import * as hermesToken from '../theme/hermes';
import type { ThemeColor } from '../theme/type';
import * as zeusToken from '../theme/zeus';

export function resolveTheme(theme?: Theme, fallback?: Theme): Theme | undefined {
  return theme ?? fallback;
}

export function resolveTokenExt(
  theme?: Theme,
  tokenExt?: Partial<ThemeColor>,
): Partial<ThemeColor> {
  if (!theme) return {};

  const baseToken = { hermes: hermesToken, zeus: zeusToken }[theme];

  return { ...baseToken, ...(tokenExt ?? {}) };
}

export function mergeTheme(theme: ThemeConfig = {}, customTheme: ThemeConfig = {}): ThemeConfig {
  const { token = {}, components = {}, ...restProps } = customTheme;
  const baseComponents = theme.components ?? {};
  const componentKeys = Array.from(
    new Set([...Object.keys(baseComponents), ...Object.keys(components)]),
  );

  return {
    ...theme,
    token: {
      ...theme.token,
      ...token,
    },
    components: componentKeys.reduce<NonNullable<ThemeConfig['components']>>((pre, cur) => {
      const baseComponent = baseComponents[cur as keyof typeof baseComponents] ?? {};
      const customComponent = components[cur as keyof typeof components] ?? {};

      return {
        ...pre,
        [cur]: {
          ...baseComponent,
          ...customComponent,
        },
      };
    }, {}),
    ...restProps,
  };
}

export function createAntdExtTheme(theme: Partial<ThemeColor>): ThemeConfig {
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

      colorError,
      colorErrorBorderHover: colorError,
      colorWarning,
      colorWarningBorderHover: colorWarning,
      colorSuccess,
      colorSuccessBorderHover: colorSuccess,

      colorTextDisabled: colorBlackL4,

      colorBgContainerDisabled: colorGreyL3,

      colorBorder: colorGreyL1,
    },
    components: {
      Button: {
        borderRadius: 4,
        colorText: colorBlackL1,
        // default 按钮各状态
        defaultColor: colorBlackL1,
        defaultBorderColor: colorGreyL1,
        defaultHoverColor: colorBlackL1,
        defaultHoverBg: colorGreyL5,
        defaultHoverBorderColor: colorGreyL1,
        defaultActiveColor: colorBlackL1,
        defaultActiveBg: colorGreyL3,
        defaultActiveBorderColor: colorGreyL1,
        defaultBgDisabled: colorWhite,
        // ghost 按钮（default type）
        defaultGhostColor: colorBlackL1,
        defaultGhostBorderColor: colorGreyL1,
        // text 按钮
        textTextColor: colorBlackL1,
        textTextHoverColor: colorBlackL1,
        textTextActiveColor: colorBlackL1,
        textHoverBg: colorGreyL5,
      },
      DatePicker: {
        controlItemBgHover: colorGreyL3,
        colorBgContainerDisabled: colorGreyL5,
        colorText: colorBlackL2,
      },
      Input: {
        activeBorderColor: colorPrimaryL3,
        hoverBorderColor: colorPrimaryL3,
        activeShadow: 'none',
      },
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
        nodeSelectedBg: colorWeakPrimary,
      },
      Dropdown: {
        controlItemBgHover: colorWeakPrimary,
      },
    },
  };
}

export function createThemeConfig(
  theme: Theme | undefined,
  tokenExt: Partial<ThemeColor>,
  customTheme?: ThemeConfig,
): ThemeConfig {
  if (!theme) return { inherit: false, ...(customTheme ?? {}) };
  return mergeTheme(createAntdExtTheme(tokenExt), customTheme ?? {});
}
