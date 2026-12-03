type StyleFn<Info, Styles> = (info: Info) => Styles;
type StyleOverride<Styles> = Partial<Styles> | undefined;
type SemanticStyles<Styles, Info> = StyleOverride<Styles> | ((info: Info) => StyleOverride<Styles>);

function isMergeableObject(value: unknown): value is object {
  return Object.prototype.toString.call(value) === '[object Object]';
}

function mergeObjects<T extends object>(base: T, override: Partial<T>): T {
  const result = { ...base };

  (Object.keys(override) as (keyof T)[]).forEach(key => {
    const overrideValue = override[key];
    if (overrideValue === undefined) return;

    const baseValue = result[key];
    result[key] = (
      isMergeableObject(baseValue) && isMergeableObject(overrideValue)
        ? mergeObjects(baseValue, overrideValue as Partial<typeof baseValue>)
        : overrideValue
    ) as T[typeof key];
  });

  return result;
}

export function mergeSemanticStyles<Styles extends object, Info = unknown>(
  base: Styles,
  styles?: SemanticStyles<Styles, Info>,
): Styles | StyleFn<Info, Styles> {
  if (typeof styles === 'function') {
    return (info: Info) => mergeObjects(base, styles(info) ?? {});
  }

  if (!styles) return base;

  return mergeObjects(base, styles);
}
