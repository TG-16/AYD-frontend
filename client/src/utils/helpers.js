export function stripWorkspaceSuffix(name, userId) {
  if (!name) return '';
  const suffix = `_${userId}`;
  if (userId && name.endsWith(suffix)) {
    return name.slice(0, -suffix.length);
  }
  const match = name.match(/^(.+)_[0-9a-f-]{36}$/i);
  return match ? match[1] : name;
}

export function formatBytes(gb) {
  if (gb < 0.001) return `${(gb * 1024 * 1024).toFixed(0)} KB`;
  if (gb < 1) return `${(gb * 1024).toFixed(1)} MB`;
  return `${gb.toFixed(2)} GB`;
}

export function copyToClipboard(text) {
  return navigator.clipboard.writeText(text);
}

export function parseJsonSafe(str) {
  try {
    return { ok: true, data: JSON.parse(str) };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

export const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

export const DATA_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'number', label: 'Number' },
  { value: 'date', label: 'Date' },
  { value: 'id', label: 'ID (UUID)' },
];

export const FILTER_OPERATORS = [
  { value: 'eq', label: 'Equals' },
  { value: 'contains', label: 'Contains' },
  { value: 'startsWith', label: 'Starts With' },
  { value: 'endsWith', label: 'Ends With' },
  { value: 'gt', label: 'Greater Than' },
  { value: 'gte', label: 'Greater or Equal' },
  { value: 'lt', label: 'Less Than' },
  { value: 'lte', label: 'Less or Equal' },
  { value: 'between', label: 'Between' },
  { value: 'in', label: 'In List' },
  { value: 'notIn', label: 'Not In List' },
];

export function isNumericType(type) {
  const t = (type || '').toLowerCase();
  return ['number', 'integer', 'float', 'decimal', 'numeric', 'real', 'double precision'].some(
    (n) => t.includes(n)
  );
}

export function isDateType(type) {
  const t = (type || '').toLowerCase();
  return ['date', 'timestamp', 'datetime', 'time'].some((d) => t.includes(d));
}
