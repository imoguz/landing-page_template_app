'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/utils/constants';
import { getWidthStyle } from '@/utils/helpers/getWidthStyle';
import { getMarginAuto } from '@/utils/helpers';
import { BOX_SHADOWS } from '@/utils/helpers/getBoxShadow';

const SectionHeader = ({ header }) => {
  const { eyebrow = {}, title = {}, subtitle = {}, layout = {} } = header;

  const hasEyebrow = eyebrow?.text?.trim();
  const hasTitle = title?.text?.trim();
  const hasSubtitle = subtitle?.text?.trim();

  if (!hasEyebrow && !hasTitle && !hasSubtitle) {
    return null;
  }

  // Container styles
  const containerStyle = {
    maxWidth: getWidthStyle(layout.maxWidth),
    borderRadius: `${layout.borderRadius || 8}px`,
    backgroundColor: layout.backgroundColor || '#ffffff',
    padding: `${layout.paddingY || 12}px ${layout.paddingX || 16}px`,
    marginTop: `${layout.marginTop || 0}px`,
    marginBottom: `${layout.marginBottom || 20}px`,
    textAlign: layout.alignment || 'center',
    border:
      layout.borderWidth && layout.borderWidth > 0
        ? `${layout.borderWidth}px solid ${layout.borderColor || '#ffffff'}`
        : 'none',
    boxShadow: BOX_SHADOWS[layout.boxShadow] || BOX_SHADOWS.none,
    ...getMarginAuto(layout.alignment),
  };

  // Line style for eyebrow
  const lineStyle = {
    width: '40px',
    height: '2px',
    borderRadius: '1px',
    backgroundColor: eyebrow.color || '#001275',
  };

  // Eyebrow text style
  const eyebrowTextStyle = {
    color: eyebrow.color || '#001275',
    fontSize: `${eyebrow.fontSize || 14}px`,
    fontWeight: eyebrow.fontWeight || 400,
    marginTop: `${eyebrow.marginTop || 0}px`,
    marginBottom: `${eyebrow.marginBottom || 8}px`,
    maxWidth: getWidthStyle(eyebrow.maxWidth),
    textAlign: eyebrow.alignment || layout.alignment || 'center',
    ...getMarginAuto(eyebrow.alignment || layout.alignment),
  };

  // Title style
  const titleStyle = {
    color: title.color || '#082680',
    fontSize: `${title.fontSize || 36}px`,
    fontWeight: title.fontWeight || 700,
    marginTop: `${title.marginTop || 0}px`,
    marginBottom: `${title.marginBottom || 16}px`,
    maxWidth: getWidthStyle(title.maxWidth),
    textAlign: title.alignment || layout.alignment || 'center',
    ...getMarginAuto(title.alignment || layout.alignment),
  };

  // Subtitle style
  const subtitleStyle = {
    color: subtitle.color || '#082680',
    fontSize: `${subtitle.fontSize || 18}px`,
    fontWeight: subtitle.fontWeight || 400,
    marginTop: `${subtitle.marginTop || 0}px`,
    marginBottom: `${subtitle.marginBottom || 0}px`,
    maxWidth: getWidthStyle(subtitle.maxWidth),
    textAlign: subtitle.alignment || layout.alignment || 'center',
    ...getMarginAuto(subtitle.alignment || layout.alignment),
  };

  const TitleTag = title?.htmlElement || 'h2';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={fadeInUp}
      className="w-full"
    >
      {/* Header Container */}
      <div style={containerStyle}>
        {/* Eyebrow */}
        {hasEyebrow && (
          <div
            className="flex items-center justify-center"
            style={eyebrowTextStyle}
          >
            <div style={lineStyle} />
            <span className="mx-3">{eyebrow.text}</span>
            <div style={lineStyle} />
          </div>
        )}

        {/* Main Title */}
        {hasTitle && <TitleTag style={titleStyle}>{title.text}</TitleTag>}

        {/* Subtitle */}
        {hasSubtitle && <p style={subtitleStyle}>{subtitle.text}</p>}
      </div>
    </motion.div>
  );
};

export default SectionHeader;
