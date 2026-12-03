/**
 * 数字字符串格式化工具。
 *
 * 保持 string 语义，不经过 Number 转换，避免大数字精度丢失
 * 和输入中间态（"1."、"-"、"" 等）被破坏。
 */

export function formatNumber(val: unknown, precision: number | undefined, division: number) {
  if (typeof val !== 'string') return '';
  let result = val;
  // 中文输入法下小数点可能输入为句号「。」，统一替换为 ASCII 小数点
  result = result.replace(/。/g, '.');
  if (precision === 0) {
    result = result.replace(/[^\d-]/g, '');
  } else {
    result = result.replace(/[^\d.-]/g, '');
  }
  result = result.replace(/^\./g, '');
  result = result.replace(/\.{2,}/g, '.');
  result = result.replace('.', '$#$').replace(/\./g, '').replace('$#$', '.');
  if (result.startsWith('-')) {
    result = result.replace('-', '$#$').replace(/-/g, '').replace('$#$', '-');
  } else {
    result = result.replace(/-/g, '');
  }
  if (result.indexOf('.') < 0 && result.startsWith('0') && result.length > 1) {
    result = result.replace(/^(-?)0+(?=\d)/, '$1');
  }
  if (
    precision !== undefined &&
    result.indexOf('.') > -1 &&
    result.length - result.indexOf('.') - 1 > precision
  ) {
    const [int, float] = result.split('.');
    if (float === undefined) {
      result = `${result}.${''.padEnd(precision, '0')}`;
    } else {
      result = `${int}.${float.slice(0, precision)}`;
    }
  }
  const divisionRule = new RegExp(`\\B(?=(\\d{${division}})+(?!\\d))`, 'g');
  if (result.indexOf('.') > -1) {
    const [int, float] = result.split('.');
    return division ? `${int.replace(divisionRule, ',')}.${float}` : result;
  }
  return division ? result.replace(divisionRule, ',') : result;
}

/** 去除千分位逗号，还原为原始数字字符串。 */
export const stripThousandths = (value: string) => value.replace(/,/g, '');
