import { getWidthStyle } from './getWidthStyle';

export const getSectionLayoutStyles = (layout = {}) => {
  const {
    backgroundType = 'solid',
    backgroundColor = '#ffffff',
    backgroundGradientTo = '#eff6ff',
    gradientDirection = 'to right',
    textColor = '#283237',
    fontFamily = 'inherit',
    marginTop = 0,
    marginBottom = 0,
    paddingY = 12,
    paddingX = 12,
    maxWidth,
    animationType = 'fadeInUp',
  } = layout;

  return {
    // Section container styles
    sectionStyle: {
      background:
        backgroundType === 'gradient'
          ? `linear-gradient(${gradientDirection}, ${backgroundColor}, ${backgroundGradientTo})`
          : backgroundColor,
      color: textColor,
      fontFamily: fontFamily,
      marginTop: `${marginTop}px`,
      marginBottom: `${marginBottom}px`,
      paddingTop: `${paddingY}px`,
      paddingBottom: `${paddingY}px`,
      paddingLeft: `${paddingX}px`,
      paddingRight: `${paddingX}px`,
      width: '100%',
    },

    // Content container styles
    containerStyle: {
      maxWidth: getWidthStyle(maxWidth),
      margin: '0 auto',
      width: '100%',
    },

    // Animation type
    animationType: animationType,
  };
};
