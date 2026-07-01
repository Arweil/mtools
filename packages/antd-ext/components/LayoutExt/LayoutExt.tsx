import { ConfigProvider } from 'antd';
import React from 'react';
import useMapTheme from '../utils/useMapTheme';
import Hermes from './Layout/Hermes';
import Zeus from './Layout/Zeus';
import type { LayoutExtProps } from './types';

const LayoutExt: React.FC<LayoutExtProps> = props => {
  const { theme: customTheme, className, ...restProps } = props;
  const { theme, themeConfig } = useMapTheme({ theme: customTheme });

  const Comp = theme === 'hermes' ? Hermes : Zeus;

  return (
    <ConfigProvider theme={themeConfig}>
      <Comp {...restProps} className={className} />
    </ConfigProvider>
  );
};

export default LayoutExt;
