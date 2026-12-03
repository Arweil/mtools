import { createStyles } from 'antd-style';

const useStyles = createStyles(({ css, prefixCls }) => ({
  outline: css`
    padding: 0;

    textarea.${prefixCls}-input {
      padding: 4px 13px;
    }

    .${prefixCls}-input-suffix {
      margin-inline-start: 8px;
    }
  `,
}));

export default useStyles;
