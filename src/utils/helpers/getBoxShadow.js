export const BOX_SHADOWS = {
  none: 'none',
  light:
    'rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px',
  medium:
    'rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px',
  regular: 'rgba(0, 0, 0, 0.24) 0px 3px 8px',
  heavy: 'rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px',
  xHeavy: 'rgba(0, 0, 0, 0.19) 0px 10px 20px, rgba(0, 0, 0, 0.23) 0px 6px 6px',
};

export const BOX_SHADOW_OPTIONS = [
  { label: 'No Shadow', value: 'none' },
  { label: 'Light Shadow', value: 'light' },
  { label: 'Medium Shadow', value: 'medium' },
  { label: 'Regular Shadow', value: 'regular' },
  { label: 'Heavy Shadow', value: 'heavy' },
  { label: 'Extra Heavy Shadow', value: 'xHeavy' },
];

export const getBoxShadowStyle = (shadowKey = 'none') => ({
  boxShadow: SHADOWS[shadowKey] || SHADOWS.none,
});
