import useLayout from './hooks/useLayout';
import OriginLayoutExt from './LayoutExt';
import type { LayoutExtType } from './types';

type LayoutExt = LayoutExtType;
const LayoutExt = OriginLayoutExt as LayoutExt;

LayoutExt.useLayout = useLayout;

export default LayoutExt;
