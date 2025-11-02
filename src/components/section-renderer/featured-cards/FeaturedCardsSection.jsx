'use client';

import React, { useRef } from 'react';
import { Row, Col } from 'antd';
import { motion, useInView } from 'framer-motion';
import { getImageUrl, getWidthStyle, getMarginAuto } from '@/utils/helpers';
import { getSectionLayoutStyles } from '@/utils/helpers';
import {
  fadeInUp,
  staggerCards,
  cardFadeIn,
  getAnimationVariant,
} from '@/utils/constants/animationVariants';
import AppImage from '@/components/common/AppImage';
import SectionHeader from '../common-renders/SectionHeader';
import HighlightBox from '../common-renders/HighlightBox';
import { BOX_SHADOWS } from '@/utils/helpers/getBoxShadow';
import { generateGradient } from '@/utils/helpers';

const FeaturedCardsSection = ({ section, isPreview = false }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const data = section?.data || {};
  const sectionID = section?.template?.slug;
  const header = data?.header || {};
  const highlightBox = data?.highlightBox || {};
  const cards = data?.cards || [];
  const gridConfig = data?.gridConfig || {};
  const cardsStyle = data?.cardsStyle || {};
  const numberBadgeStyleConfig = cardsStyle?.numberBadge || {};

  const layout = data?.layout || {};
  const { sectionStyle, containerStyle, animationType } =
    getSectionLayoutStyles(layout);

  // Card shadow from cardsStyle
  const cardShadow = BOX_SHADOWS[cardsStyle?.boxShadow] || BOX_SHADOWS.medium;

  // Card styles
  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: cardShadow,
    height: '100%',
    width: '100%',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
  };

  // Card title styles
  const cardTitleStyle = {
    color: cardsStyle?.title?.color || '#1f2937',
    fontSize: `${cardsStyle?.title?.fontSize || 19}px`,
    fontWeight: cardsStyle?.title?.fontWeight || 600,
    textAlign: cardsStyle?.title?.textAlign || 'center',
    lineHeight: '1.3',
    margin: '0 0 8px 0',
    width: '100%',
  };

  // Card subtitle styles
  const cardSubtitleStyle = {
    color: cardsStyle?.subtitle?.color || '#6b7280',
    fontSize: `${cardsStyle?.subtitle?.fontSize || 15}px`,
    fontWeight: cardsStyle?.subtitle?.fontWeight || 500,
    textAlign: cardsStyle?.subtitle?.textAlign || 'center',
    lineHeight: '1.4',
    margin: '0 0 12px 0',
    width: '100%',
  };

  // Card description styles
  const cardDescriptionStyle = {
    color: cardsStyle?.description?.color || '#4b5563',
    fontSize: `${cardsStyle?.description?.fontSize || 15}px`,
    fontWeight: cardsStyle?.description?.fontWeight || 400,
    textAlign: cardsStyle?.description?.textAlign || 'center',
    lineHeight: '1.5',
    margin: 0,
    width: '100%',
  };

  // Number badge styles
  const showNumberBadge = numberBadgeStyleConfig?.showNumberBadge;
  const badgeBackgroundType =
    numberBadgeStyleConfig?.backgroundType || 'gradient';
  const badgeColor = numberBadgeStyleConfig?.backgroundColor || '#0094d8';
  const badgeGradientTo =
    numberBadgeStyleConfig?.backgroundGradientTo || '#29c3f3';
  const badgeGradientDirection =
    numberBadgeStyleConfig?.gradientDirection || 'to right';

  const numberBadgeStyle = {
    background:
      badgeBackgroundType === 'gradient'
        ? generateGradient(badgeColor, badgeGradientTo, badgeGradientDirection)
        : badgeColor,
    color: numberBadgeStyleConfig?.textColor || '#ffffff',
    fontSize: `${numberBadgeStyleConfig?.fontSize || 48}px`,
    fontWeight: numberBadgeStyleConfig?.fontWeight || 900,
    padding: `${numberBadgeStyleConfig?.padding || 16}px`,
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  };

  // Animation variant
  const animationVariant = getAnimationVariant(animationType);

  // Cards animation type - data'dan al veya cardsStyle'dan al
  const cardsAnimationType =
    data?.cardsAnimationType ||
    cardsStyle?.cardsAnimationType ||
    'staggerCards';

  // Render card
  const renderCard = (card, index) => {
    const cardImage = card.image?.url || card.image;
    const imageUrl = getImageUrl(cardImage);

    return (
      <Col
        key={card.id || `card-${index}`}
        xs={gridConfig.xs || 24}
        sm={gridConfig.sm || 12}
        md={gridConfig.md || 8}
        lg={gridConfig.lg || 6}
        style={{
          display: 'flex',
          width: '100%',
          marginTop: showNumberBadge ? '40px' : '0',
        }}
      >
        <motion.div
          style={cardStyle}
          variants={
            cardsAnimationType === 'staggerCards' ? cardFadeIn : fadeInUp
          }
          custom={index}
          whileHover={{
            y: -8,
            scale: 1.02,
            transition: { duration: 0.3 },
          }}
          className="relative"
        >
          {/* Number Badge */}
          {showNumberBadge && (
            <div
              className="absolute top-0 z-10 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center"
              style={numberBadgeStyle}
            >
              {index + 1}
            </div>
          )}

          {/* Card Image */}
          {imageUrl && (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '200px',
                overflow: 'hidden',
              }}
            >
              <AppImage
                src={imageUrl}
                alt={card.title || 'Card image'}
                width={'100%'}
                height={'100%'}
                className="object-cover"
                style={{
                  borderTopLeftRadius: '12px',
                  borderTopRightRadius: '12px',
                }}
              />
            </div>
          )}

          {/* Card Content */}
          <div
            style={{
              padding: '24px',
              width: '100%',
              textAlign: cardsStyle?.title?.textAlign || 'center',
            }}
          >
            {card.title && <h6 style={cardTitleStyle}>{card.title}</h6>}

            {card.subtitle && <p style={cardSubtitleStyle}>{card.subtitle}</p>}

            {card.description && (
              <p style={cardDescriptionStyle}>{card.description}</p>
            )}
          </div>
        </motion.div>
      </Col>
    );
  };

  return (
    <section
      id={sectionID}
      ref={ref}
      style={sectionStyle}
      className="overflow-hidden"
    >
      <div style={containerStyle}>
        {/* Section Header */}
        <SectionHeader header={header} />

        {/* Highlight Box */}
        <HighlightBox highlightBox={highlightBox} isInView={isInView} />

        {/* Cards Grid */}
        {cards.length > 0 && (
          <motion.div
            variants={
              cardsAnimationType === 'staggerCards' ? staggerCards : fadeInUp
            }
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{
              width: '100%',
              maxWidth: getWidthStyle(layout.maxWidth),
              ...getMarginAuto(layout.alignment),
            }}
          >
            <Row
              gutter={[gridConfig.gutterX || 24, gridConfig.gutterY || 32]}
              justify="start"
              style={{
                width: '100%',
                margin: 0,
              }}
            >
              {cards.map((card, index) => renderCard(card, index))}
            </Row>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeaturedCardsSection;
