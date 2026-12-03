import React from 'react';
import renderWithTheme from '../utils/renderWithTheme';
import useTokenExt from '../utils/useTokenExt';
import Hermes from './Layout/Hermes';
import Zeus from './Layout/Zeus';
import type { LayoutExtProps } from './types';

const LayoutExt: React.FC<LayoutExtProps> = props => {
  const { theme: customTheme, className, ...restProps } = props;
  const { theme, themeConfig } = useTokenExt(customTheme);

  const Comp = theme === 'zeus' ? Zeus : Hermes;

  return renderWithTheme(customTheme, themeConfig, <Comp {...restProps} className={className} />);
};

export default LayoutExt;
