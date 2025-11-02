// HeroSection.jsx renderer (güncellenmiş slider kısmı)
'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Row, Col } from 'antd';
import { motion, useInView } from 'framer-motion';
import { getImageUrl, scrollToId } from '@/utils/helpers';
import {
  fadeInUp,
  containerVariants,
  listItemVariants,
  buttonHover,
  buttonTap,
  getAnimationVariant,
} from '@/utils/constants/animationVariants';
import HeroSlider from './HeroSlider'; // Yeni slider component'ini import ediyoruz
import { Award, ArrowRight, Phone } from 'lucide-react';

const HeroSection = ({ section, isPreview = false }) => {
  const ref = useRef(null);
  const [iconSize, setIconSize] = useState(20);
  const isInView = useInView(ref, { once: true, margin: '-20% 0px' });

  const data = section?.data || {};
  const sectionID = section?.template?.slug;
  const header = data?.header || {};
  const heroContent = data?.heroContent || {};
  const sliderImages = data?.slider || []; // sliderImages olarak değiştirildi
  const sliderConfig = data?.sliderConfig || {}; // sliderConfig olarak değiştirildi
  const featureCards = data?.featureCards || {};

  // Responsive icon size
  useEffect(() => {
    const checkScreenSize = () => {
      setIconSize(window.innerWidth < 640 ? 16 : 20);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Width helper function
  const getWidth = (value, defaultWidth = '100%') => {
    if (!value && value !== 0) return defaultWidth;
    return typeof value === 'number' ? `${value}px` : value;
  };

  // Section container styles
  const sectionStyle = {
    background:
      data?.backgroundType === 'gradient'
        ? `linear-gradient(${data?.gradientDirection || 'to right'}, ${
            data?.backgroundColor || '#e5eaee'
          }, ${data?.backgroundGradientTo || '#e5eaee'})`
        : data?.backgroundColor || '#e5eaee',
    color: data?.textColor || '#112d4e',
    fontFamily: data?.fontFamily || 'inherit',
    fontSize: `${data?.fontSize || 16}px`,
    marginTop: `${data?.marginTop || 0}px`,
    marginBottom: `${data?.marginBottom || 0}px`,
    paddingTop: `${data?.paddingTop || 16}px`,
    paddingBottom: `${data?.paddingBottom || 0}px`,
    paddingLeft: `${data?.paddingLeft || 10}px`,
    paddingRight: `${data?.paddingRight || 10}px`,
    width: '100%',
    overflow: 'hidden',
  };

  // Content container styles
  const containerStyle = {
    maxWidth: getWidth(data?.maxWidth, '1280px'),
    margin: '0 auto',
    width: '100%',
  };

  // Header alignment
  const headerAlignment = header?.alignment || 'left';

  // Header main title element
  const DynamicTag = header?.title?.htmlElement || 'h1';

  // Animation variant
  const animationVariant = getAnimationVariant(
    data?.animationType || 'fadeInUp'
  );

  // Button background style
  const getButtonBackground = (button) => {
    if (button?.backgroundType === 'gradient') {
      return `linear-gradient(to right, ${
        button?.backgroundColor || '#003262'
      }, ${button?.backgroundGradientTo || '#004898'})`;
    }
    return button?.backgroundColor || '#003262';
  };

  // Button styles
  const getButtonStyle = (button) => ({
    background: getButtonBackground(button),
    color: button?.textColor || '#ffffff',
    borderRadius: `${button?.borderRadius || 8}px`,
    border: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    height: '42px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    textDecoration: 'none',
    cursor: 'pointer',
    boxShadow:
      button?.shadow === 'none' ? 'none' : '0 4px 12px rgba(0, 0, 0, 0.15)',
    transition: 'all 0.3s ease',
  });

  // Feature item styles
  const featureItemStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: '8px',
    padding: '8px 12px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    transition: 'background-color 0.3s ease',
    width: '100%',
    maxWidth: '500px',
  };

  // Hero image container styles
  const sliderContainerStyle = {
    backgroundColor: sliderConfig?.backgroundColor || '#ffffff',
    borderRadius: `${sliderConfig?.borderRadius || 16}px`,
    padding: '10px',
    overflow: 'hidden',
    boxShadow:
      sliderConfig?.shadow === 'none'
        ? 'none'
        : '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    width: '100%',
    height: 'auto',
  };

  // Render icon component
  const renderIcon = (iconName, size = 20) => {
    const iconProps = { size };

    switch (iconName) {
      case 'ArrowRight':
        return <ArrowRight {...iconProps} />;
      case 'Phone':
        return (
          <Phone {...iconProps} fill="currentColor" className="scale-x-[-1]" />
        );
      case 'Award':
        return <Award {...iconProps} />;
      default:
        return <ArrowRight {...iconProps} />;
    }
  };

  // Render button
  const renderButton = (button, isPrimary = true) => {
    if (!button?.text) return null;

    const handleClick = (e, link) => {
      if (link?.startsWith('#')) {
        e.preventDefault();
        scrollToId(link.substring(1));
      }
    };

    return (
      <motion.a
        href={button.link || '#'}
        style={getButtonStyle(button)}
        whileHover={buttonHover}
        whileTap={buttonTap}
        onClick={(e) => handleClick(e, button.link)}
        className="no-underline"
      >
        {button.text}
        {button.showIcon && button.icon && renderIcon(button.icon, 20)}
      </motion.a>
    );
  };

  // Render feature cards section
  const renderFeatureCards = () => {
    if (!featureCards?.showFeatureCards) return null;

    const cards = featureCards.cards || [];
    const gridConfig = featureCards.gridConfig || {};

    return (
      <section
        className="relative w-full flex justify-center pt-8"
        style={{ backgroundColor: featureCards.backgroundColor || '#f5f5f5' }}
      >
        <div
          className="absolute top-0 h-48 w-full"
          style={{
            backgroundColor: featureCards.topBackgroundColor || '#e5eaee',
          }}
        />
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: `repeat(${gridConfig.lg || 4}, 1fr)`,
            gap: `${gridConfig.gapX || 16}px ${gridConfig.gapY || 16}px`,
            maxWidth: '1200px',
            width: '100%',
          }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.id || `card-${index}`}
              className="bg-white rounded-xl shadow-md p-2"
              style={{
                width: '100%',
                height: '290px',
                perspective: '1000px',
              }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative w-full h-full bg-[#112d4e] rounded-xl text-white text-center flex flex-col items-center justify-center p-4">
                <h3 className="text-lg font-medium mb-2 leading-tight">
                  {card.frontTitle}
                </h3>
                <p className="text-sm font-light leading-snug">
                  {card.frontDesc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  };

  // Handle slide click
  const handleSlideClick = () => {
    // Burada slider tıklama işlevselliğini ekleyebilirsiniz
    // Örneğin: scrollToId("target-section");
  };

  return (
    <>
      <section
        id={sectionID}
        ref={ref}
        style={sectionStyle}
        className="pt-4 overflow-hidden"
      >
        <div style={containerStyle}>
          <Row gutter={[0, 32]} className="w-full" style={{ margin: 0 }}>
            {/* Left Content Column */}
            <Col
              xs={{ span: 24, order: 2 }}
              md={{ span: 14, order: 1 }}
              lg={{ span: 15, order: 1 }}
              style={{ paddingRight: '0' }}
            >
              <div style={{ width: '100%' }}>
                {/* Eyebrow Badge */}
                {header?.eyebrow?.text && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }
                    }
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#ffffff',
                      padding: '4px 16px',
                      borderRadius: '999px',
                      marginBottom: `${header?.eyebrow?.marginBottom || 8}px`,
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    <Award
                      size={16}
                      style={{ color: header?.eyebrow?.color || '#004898' }}
                    />
                    <p
                      style={{
                        color: header?.eyebrow?.color || '#004898',
                        fontSize: `${header?.eyebrow?.fontSize || 14}px`,
                        fontWeight: header?.eyebrow?.fontWeight || '600',
                        fontStyle: 'italic',
                        margin: 0,
                        lineHeight: '1rem',
                      }}
                    >
                      {header.eyebrow.text}
                    </p>
                  </motion.div>
                )}

                {/* Main Title */}
                {header?.title?.text && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                    }
                    transition={{
                      duration: 0.7,
                      ease: [0.6, -0.05, 0.01, 0.99],
                    }}
                  >
                    <DynamicTag
                      style={{
                        color: header.title.color || '#112d4e',
                        fontSize: `${header.title.fontSize || 48}px`,
                        fontWeight: header.title.fontWeight || '700',
                        lineHeight: '1.2',
                        margin: `${header.title.marginTop || 0}px 0 ${
                          header.title.marginBottom || 16
                        }px 0`,
                        maxWidth: getWidth(header.title.maxWidth, '100%'),
                        textAlign: header.title.alignment || 'left',
                        width: '100%',
                      }}
                      className="tracking-tight"
                    >
                      {header.title.text}
                    </DynamicTag>
                  </motion.div>
                )}

                {/* Subtitle */}
                {header?.subtitle?.text && (
                  <motion.div
                    className="mb-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                  >
                    {header.subtitle.text.split('\n').map((line, index) => (
                      <motion.p
                        key={index}
                        variants={fadeInUp}
                        style={{
                          color: header.subtitle.color || '#112d4e',
                          fontSize: `${header.subtitle.fontSize || 18}px`,
                          fontWeight: header.subtitle.fontWeight || '400',
                          lineHeight: '1.5',
                          margin: '0 0 8px 0',
                          maxWidth: getWidth(header.subtitle.maxWidth, '100%'),
                          textAlign: header.subtitle.alignment || 'left',
                          width: '100%',
                        }}
                        className="tracking-tighter font-light"
                      >
                        {line}
                      </motion.p>
                    ))}
                  </motion.div>
                )}

                {/* Features List */}
                {heroContent?.features && heroContent.features.length > 0 && (
                  <motion.ul
                    className="space-y-2 pl-0 mb-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    style={{ width: '100%' }}
                  >
                    {heroContent.features.map((feature, index) => (
                      <motion.li
                        key={feature.id || `feature-${index}`}
                        variants={listItemVariants}
                        style={featureItemStyle}
                        whileHover={{
                          x: 5,
                          backgroundColor: 'rgba(255, 255, 255, 0.8)',
                        }}
                        className="flex items-start gap-2"
                      >
                        <div
                          style={{
                            flexShrink: 0,
                            padding: '4px',
                            backgroundColor: feature.iconColor || '#77b255',
                            borderRadius: '6px',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <span style={{ fontSize: '14px' }}>
                            {feature.icon}
                          </span>
                        </div>
                        <div style={{ width: '100%' }}>
                          <p
                            style={{
                              fontSize: '14px',
                              fontWeight: '500',
                              color: data?.textColor || '#112d4e',
                              margin: '0 0 2px 0',
                              lineHeight: '1.2',
                            }}
                          >
                            {feature.title}
                          </p>
                          <p
                            style={{
                              fontSize: '13px',
                              fontWeight: '300',
                              color: data?.textColor || '#112d4e',
                              margin: 0,
                              lineHeight: '1.2',
                            }}
                          >
                            {feature.description}
                          </p>
                        </div>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}

                {/* Call-to-Action Buttons */}
                {(heroContent?.buttons?.primary?.text ||
                  heroContent?.buttons?.secondary?.text) && (
                  <motion.div
                    className="flex flex-col sm:flex-row justify-start items-center gap-4 w-full max-w-full sm:max-w-[400px] ml-0 lg:ml-10 mt-7 mb-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                    }
                    transition={{ duration: 0.5, delay: 0.8 }}
                    style={{ width: '100%' }}
                  >
                    {heroContent.buttons.primary?.text && (
                      <div style={{ width: '100%' }}>
                        {renderButton(heroContent.buttons.primary, true)}
                      </div>
                    )}
                    {heroContent.buttons.secondary?.text && (
                      <div style={{ width: '100%' }}>
                        {renderButton(heroContent.buttons.secondary, false)}
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </Col>

            {/* Right Slider Column */}
            {sliderImages.length > 0 && (
              <Col
                xs={{ span: 24, order: 1 }}
                md={{ span: 10, order: 2 }}
                lg={{ span: 9, order: 2 }}
                style={{ paddingLeft: '0' }}
              >
                <motion.div
                  initial={{ x: 50, opacity: 0, rotateY: 15 }}
                  animate={
                    isInView
                      ? { x: 0, opacity: 1, rotateY: 0 }
                      : { x: 50, opacity: 0, rotateY: 15 }
                  }
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                  style={sliderContainerStyle}
                >
                  <HeroSlider
                    sliderImages={sliderImages}
                    sliderConfig={sliderConfig}
                    onSlideClick={handleSlideClick}
                  />
                </motion.div>
              </Col>
            )}
          </Row>
        </div>
      </section>

      {/* Feature Cards Section */}
      {renderFeatureCards()}
    </>
  );
};

export default HeroSection;
