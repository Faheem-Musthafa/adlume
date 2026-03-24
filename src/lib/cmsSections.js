import { DEFAULT_SITE_CONTENT } from './defaultContent';

export const CMS_SECTION_KEYS = Object.keys(DEFAULT_SITE_CONTENT);

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function deepMerge(base, override) {
  if (Array.isArray(base)) {
    if (!Array.isArray(override)) {
      return base;
    }

    const baseItemsAreObjects = base.every((item) => isPlainObject(item));
    const overrideItemsAreObjects = override.every((item) => isPlainObject(item));

    if (baseItemsAreObjects && overrideItemsAreObjects) {
      const fallbackTemplate = base[base.length - 1] ?? {};

      return override.map((item, index) => {
        const template = base[index] ?? fallbackTemplate;
        return deepMerge(template, item);
      });
    }

    return override;
  }

  if (isPlainObject(base)) {
    const result = { ...base };
    const overrideObject = isPlainObject(override) ? override : {};
    const keys = new Set([...Object.keys(base), ...Object.keys(overrideObject)]);

    keys.forEach((key) => {
      if (!(key in overrideObject)) {
        result[key] = base[key];
        return;
      }

      result[key] = deepMerge(base[key], overrideObject[key]);
    });

    return result;
  }

  return override ?? base;
}

export function cloneContent(value) {
  return JSON.parse(JSON.stringify(value));
}

export function createDefaultSiteContent() {
  return cloneContent(DEFAULT_SITE_CONTENT);
}

export function mergeCmsContent(rows = []) {
  const rowMap = Object.fromEntries(
    rows
      .filter((row) => row?.key)
      .map((row) => [row.key, row.content ?? {}]),
  );

  return CMS_SECTION_KEYS.reduce((accumulator, key) => {
    accumulator[key] = deepMerge(DEFAULT_SITE_CONTENT[key], rowMap[key]);
    return accumulator;
  }, {});
}

export function createSectionSeedRows() {
  return CMS_SECTION_KEYS.map((key) => ({
    key,
    content: cloneContent(DEFAULT_SITE_CONTENT[key]),
  }));
}

export function getServiceById(content, serviceId) {
  return content.services.items.find((service) => service.id === serviceId) ?? null;
}

export function getServiceOptions(content) {
  return content.services.items.map((service) => service.name);
}
