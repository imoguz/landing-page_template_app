//  Convert width value to valid CSS width.

export const getWidthStyle = (value) => {
  if (typeof value === 'number' && value !== 0) {
    return `${value}px`;
  }
  return '100%';
};
