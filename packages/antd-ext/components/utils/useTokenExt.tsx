import { useContext, useMemo } from 'react';
import type { Theme } from '../ConfigProviderExt/context';
import { AntdExtGlobalContext } from '../ConfigProviderExt/context';
import * as hermesToken from '../theme/hermes';
import type { ThemeColor } from '../theme/type';
import * as zeusToken from '../theme/zeus';

export default function useTokenExt(customTheme: Theme): Partial<ThemeColor> {
  const { themeExt, mergedTokenExt } = useContext(AntdExtGlobalContext);
  const tokenExt = useMemo(() => {
    return {
      hermes: { ...hermesToken, ...mergedTokenExt },
      zeus: { ...zeusToken, ...mergedTokenExt },
      // default: no custom colors, use antd native tokens only
      default: {} as Partial<ThemeColor>,
    }[customTheme || themeExt];
  }, [mergedTokenExt, customTheme, themeExt]);

  return tokenExt;
}
