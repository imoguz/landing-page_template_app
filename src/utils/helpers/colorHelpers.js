export const generateGradient = (
  startColor,
  endColor,
  direction = 'to right'
) => {
  return `linear-gradient(${direction}, ${startColor}, ${endColor})`;
};

export const normalizeColor = (color, defaultColor = '#888888') => {
  if (!color) return defaultColor;
  if (typeof color === 'string') return color;
  if (color?.metaColor) {
    const { r, g, b } = color.metaColor;
    return `#${r.toString(16).padStart(2, '0')}${g
      .toString(16)
      .padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }
  return defaultColor;
};

export const getFormColorValue = (form, path, defaultValue = '#ffffff') => {
  try {
    const colorValue = form.getFieldValue(path);
    return normalizeColor(colorValue || defaultValue);
  } catch (error) {
    return normalizeColor(defaultValue);
  }
};

export const updateFormColorValue = (form, path, value) => {
  try {
    const paths = Array.isArray(path) ? path : [path];

    if (paths.length === 1) {
      form.setFieldsValue({
        [paths[0]]: value,
      });
    } else if (paths.length === 2) {
      const currentValue = form.getFieldValue(paths[0]) || {};
      form.setFieldsValue({
        [paths[0]]: {
          ...currentValue,
          [paths[1]]: value,
        },
      });
    } else if (paths.length === 3) {
      const parentValue = form.getFieldValue(paths[0]) || {};
      const childValue = parentValue[paths[1]] || {};

      form.setFieldsValue({
        [paths[0]]: {
          ...parentValue,
          [paths[1]]: {
            ...childValue,
            [paths[2]]: value,
          },
        },
      });
    }
  } catch (error) {
    console.warn('Form update error:', error);
  }
};

// Background Color pattern
// backgroundColor: normalizeColor(section.data?.backgroundColor)

// Color pattern
// import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';

// const MyComponent = ({ form }) => {
//   const myColor = getFormColorValue(form, ['path', 'to', 'color'], '#defaultColor');

//   return (
//     <ColorPicker
//       value={myColor}
//       onChange={(color) =>
//         updateFormColorValue(form, ['path', 'to', 'color'], color.toHexString())
//       }
//     />
//   );
// };
