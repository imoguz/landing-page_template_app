export const getMarginAuto = (alignment) => {
  switch (alignment) {
    case 'left':
      return { marginRight: 'auto' };
    case 'right':
      return { marginLeft: 'auto' };
    default:
      return { marginLeft: 'auto', marginRight: 'auto' };
  }
};
