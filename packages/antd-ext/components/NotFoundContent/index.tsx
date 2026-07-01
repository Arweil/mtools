import { css as emotionCss } from '@emotion/css';
import { createStyles } from 'antd-style';
import useLocale from 'antd/es/locale/useLocale';
import classNames from 'classnames';
import type { ThemeColor } from '../theme/type';
import { useMapTheme } from '../utils';
import { mtPrefixCls as _mtPrefixCls } from '../utils/config';
import usePrefixCls from '../utils/usePrefixCls';
import NotFound from './img/NotFound';

const empty = emotionCss`
  display: flex;
  align-items: center;
  flex-direction: column;
`;

const emptyImg = emotionCss`
  width: 100px;
  height: 58px;
  margin: 18px auto 8px;
`;

const useNotFoundStyles = createStyles(
  ({ token, css, prefixCls }, tokenExt: Partial<ThemeColor>) => ({
    emptyText: css`
      color: ${token.colorTextDisabled};
      font-size: 12px;
      line-height: 18px;
    `,
    themeDescription: css`
      .${prefixCls}-${_mtPrefixCls}-empty-description {
        color: ${tokenExt.colorBlackL4};
      }
    `,
  }),
);

function NotFoundContentBase(props: { className?: string }) {
  const { className } = props;
  const [txt] = useLocale('Empty');
  const { prefixCls, mtPrefixCls } = usePrefixCls();
  const { tokenExt } = useMapTheme({});
  const { styles } = useNotFoundStyles(tokenExt);

  return (
    <div className={classNames(`${prefixCls}-${mtPrefixCls}-empty`, empty, className)}>
      <div className={emptyImg}>
        <NotFound />
      </div>
      <div
        className={classNames(`${prefixCls}-${mtPrefixCls}-empty-description`, styles.emptyText)}
      >
        {txt.description}
      </div>
    </div>
  );
}

export default function NotFoundContent() {
  const { tokenExt } = useMapTheme({});
  const { styles } = useNotFoundStyles(tokenExt);
  return <NotFoundContentBase className={styles.themeDescription} />;
}
