import type { PaginationLocale } from '@rc-component/pagination/es/interface';
import type { Locale } from 'antd/es/locale';

// 扩展 PaginationLocale 接口
export interface PaginationLocaleExt extends PaginationLocale {
  showTotalTemplate?: string;
}

// 扩展 Locale 接口
export interface LocaleExt extends Omit<Locale, 'Pagination'> {
  Pagination?: PaginationLocaleExt;
}
