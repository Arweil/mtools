import type { GetProp, GetProps } from 'antd';
import { Cascader } from 'antd';
import NotFoundContent from '../NotFoundContent';
import { mergeSemanticStyles } from '../utils';

export type CascaderExtProps = GetProps<typeof Cascader>;
type CascaderStyles = NonNullable<GetProp<typeof Cascader, 'styles', 'Return'>>;

const defaultStyles: CascaderStyles = {
  popup: {
    root: { minHeight: 148 },
    listItem: { width: '100%', maxWidth: 'none' },
  },
};

export default function CascaderExt(props: CascaderExtProps) {
  const { styles, ...restProps } = props;

  return (
    <Cascader
      notFoundContent={<NotFoundContent />}
      styles={mergeSemanticStyles(defaultStyles, styles)}
      {...restProps}
    />
  );
}
