'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/utils/constants/animationVariants';
import { getWidthStyle, getMarginAuto } from '@/utils/helpers';
import { BOX_SHADOWS } from '@/utils/helpers/getBoxShadow';

const HighlightBox = ({ highlightBox, isInView = true }) => {
  if (!highlightBox?.showHighlight) return null;

  const { mainText = {}, calloutText = {}, layout = {} } = highlightBox;

  const hasMainText = mainText?.text?.trim();
  const hasCalloutText = calloutText?.text?.trim();

  if (!hasMainText && !hasCalloutText) return null;

  // Container styles
  const containerStyle = {
    maxWidth: getWidthStyle(layout.maxWidth),
    borderRadius: `${layout.borderRadius || 12}px`,
    backgroundColor: layout.backgroundColor || '#ffffff',
    padding: `${layout.paddingY || 24}px ${layout.paddingX || 24}px`,
    marginTop: `${layout.marginTop || 0}px`,
    marginBottom: `${layout.marginBottom || 16}px`,
    textAlign: layout.alignment || 'center',
    border:
      layout.borderWidth && layout.borderWidth > 0
        ? `${layout.borderWidth}px solid ${layout.borderColor || '#f5f5f5'}`
        : 'none',
    boxShadow: BOX_SHADOWS[layout.boxShadow] || BOX_SHADOWS.medium,
    ...getMarginAuto(layout.alignment),
  };

  // Main text styles
  const mainTextStyle = {
    color: mainText.color || '#023047',
    fontSize: `${mainText.fontSize || 16}px`,
    fontWeight: mainText.fontWeight || 400,
    marginBottom: `${mainText.marginBottom || 12}px`,
    textAlign: mainText.alignment || layout.alignment || 'center',
    maxWidth: getWidthStyle(mainText.maxWidth),
    ...getMarginAuto(mainText.alignment || layout.alignment),
  };

  // Callout text container styles
  const calloutContainerStyle = {
    backgroundColor: calloutText.backgroundColor || '#FACC15',
    borderRadius: `${calloutText.borderRadius || 0}px`,
    padding: `${calloutText.paddingY || 12}px ${calloutText.paddingX || 16}px`,
    borderLeft:
      calloutText.borderLeftWidth && calloutText.borderLeftWidth > 0
        ? `${calloutText.borderLeftWidth || 8}px solid ${
            calloutText.borderColor || '#FEFCE8'
          }`
        : 'none',
    maxWidth: getWidthStyle(calloutText.maxWidth),
    textAlign: calloutText.alignment || 'left',
    margin: calloutText.margin || '0',
    ...getMarginAuto(calloutText.alignment),
  };

  // Callout text styles
  const calloutTextStyle = {
    color: calloutText.color || '#023047',
    fontSize: `${calloutText.fontSize || 16}px`,
    fontWeight: calloutText.fontWeight || 400,
    textAlign: calloutText.alignment || 'left',
  };

  return (
    <motion.div
      className="mb-12"
      variants={fadeInUp}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      <motion.div style={containerStyle}>
        {/* Main Text */}
        {hasMainText && (
          <motion.p style={mainTextStyle}>{mainText.text}</motion.p>
        )}

        {/* Callout Text */}
        {hasCalloutText && (
          <motion.div
            style={calloutContainerStyle}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <p style={calloutTextStyle}>{calloutText.text}</p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default HighlightBox;
