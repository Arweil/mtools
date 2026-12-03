import { createStyles } from 'antd-style';
import useLocale from 'antd/es/locale/useLocale';
import type { Theme } from '../ConfigProviderExt/context';
import type { ThemeColor } from '../theme/type';
import { mtPrefixCls as _mtPrefixCls } from '../utils/config';
import usePrefixCls from '../utils/usePrefixCls';
import useTokenExt from '../utils/useTokenExt';
import NotFound from './img/NotFound';

const useNotFoundStyles = createStyles(
  (
    { token, css, prefixCls },
    { theme, tokenExt }: { theme?: Theme; tokenExt: Partial<ThemeColor> },
  ) => ({
    root: css`
      display: flex;
      align-items: center;
      flex-direction: column;
    `,
    emptyImg: css`
      width: 100px;
      height: 58px;
      margin: 18px auto 8px;
    `,
    emptyText: css`
      color: ${token.colorTextDisabled};
      font-size: 12px;
      line-height: 18px;
    `,
    themeDescription: !theme
      ? css``
      : css`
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
  const { theme, tokenExt } = useTokenExt();
  const { styles, cx } = useNotFoundStyles({ theme, tokenExt });

  return (
    <div className={cx(`${prefixCls}-${mtPrefixCls}-empty`, styles.root, className)}>
      <div className={styles.emptyImg}>
        <NotFound />
      </div>
      <div className={cx(`${prefixCls}-${mtPrefixCls}-empty-description`, styles.emptyText)}>
        {txt.description}
      </div>
    </div>
  );
}

export default function NotFoundContent() {
  const { theme, tokenExt } = useTokenExt();
  const { styles } = useNotFoundStyles({ theme, tokenExt });
  return <NotFoundContentBase className={styles.themeDescription} />;
}
