'use client';

import React, { useState, useRef } from 'react';
import { Collapse } from 'antd';
import { CaretRightOutlined } from '@ant-design/icons';
import { motion, useInView } from 'framer-motion';
import { getSectionLayoutStyles } from '@/utils/helpers';
import { getWidthStyle, getMarginAuto } from '@/utils/helpers';
import { BOX_SHADOWS } from '@/utils/helpers/getBoxShadow';
import {
  fadeInUp,
  staggerContainer,
  getAnimationVariant,
} from '@/utils/constants/animationVariants';
import SectionHeader from '../common-renders/SectionHeader';
import HighlightBox from '../common-renders/HighlightBox';

const FAQSection = ({ section, isPreview = false }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const data = section?.data || {};
  const sectionID = section?.template?.slug;
  const header = data?.header || {};
  const highlightBox = data?.highlightBox || {};
  const accordion = data?.accordion || {};
  const decorativeElements = data?.decorativeElements || {};

  const layout = data?.layout || {};
  const { sectionStyle, containerStyle, animationType } =
    getSectionLayoutStyles(layout);

  // Accordion state
  const [leftActiveKeys, setLeftActiveKeys] = useState([]);
  const [rightActiveKeys, setRightActiveKeys] = useState([]);

  // Accordion styles from data
  const panelStyleConfig = accordion?.panelStyle || {};
  const labelStyleConfig = accordion?.labelStyle || {};
  const contentStyleConfig = accordion?.contentStyle || {};
  const expandIconConfig = accordion?.expandIcon || {};

  // Panel style
  const panelStyle = {
    marginBottom: 16,
    background: panelStyleConfig.background || '#ffffffe5',
    borderRadius: `${panelStyleConfig.borderRadius || 12}px`,
    border: `1px solid ${panelStyleConfig.borderColor || '#e5e7eb'}`,
    boxShadow: BOX_SHADOWS[panelStyleConfig.boxShadow] || BOX_SHADOWS.medium,
  };

  // Custom expand icon component
  const CustomExpandIcon = ({ isActive }) => (
    <motion.div
      initial={false}
      animate={{ rotate: isActive ? 90 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="flex items-center justify-center"
    >
      <CaretRightOutlined
        style={{
          fontSize: '20px',
          color: isActive
            ? expandIconConfig.activeColor || '#ef4444'
            : expandIconConfig.inactiveColor || '#2563eb',
        }}
      />
    </motion.div>
  );

  // Get item style for collapse items
  const getItemStyle = (items, activeKeys) => {
    return items.map((item) => ({
      key: item.key,
      label: (
        <span
          style={{
            fontSize: `${labelStyleConfig.fontSize || 16}px`,
            fontWeight: labelStyleConfig.fontWeight || 600,
            lineHeight: '1.3',
            textTransform: 'uppercase',
            transition: 'color 0.3s ease',
            color: activeKeys.includes(item.key)
              ? labelStyleConfig.activeColor || '#ef4444'
              : labelStyleConfig.inactiveColor || '#023168',
          }}
        >
          {item.label}
        </span>
      ),
      children: (
        <p
          style={{
            fontSize: `${contentStyleConfig.fontSize || 14}px`,
            fontWeight: contentStyleConfig.fontWeight || 400,
            lineHeight: '1.5',
            color: contentStyleConfig.color || '#324a6d',
            paddingLeft: '12px',
            margin: 0,
          }}
        >
          {item.children}
        </p>
      ),
      style: panelStyle,
    }));
  };

  // Animation variant
  const animationVariant = getAnimationVariant(animationType);

  return (
    <section
      id={sectionID}
      ref={ref}
      style={sectionStyle}
      className="relative overflow-hidden"
    >
      {/* Decorative Circles */}
      {decorativeElements.showTopCircle && (
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-20"
          style={{
            backgroundColor: decorativeElements.topCircleColor || '#bfdbfe',
            transform: 'translate(50%, -50%)',
          }}
        />
      )}

      {decorativeElements.showBottomCircle && (
        <div
          className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10"
          style={{
            backgroundColor: decorativeElements.bottomCircleColor || '#c7d2fe',
            transform: 'translate(-50%, 50%)',
          }}
        />
      )}

      <div style={containerStyle} className="relative z-10">
        {/* Section Header */}
        <SectionHeader header={header} />

        {/* Highlight Box */}
        <HighlightBox highlightBox={highlightBox} isInView={isInView} />

        {/* Accordion Content */}
        {accordion.leftAccordionData || accordion.rightAccordionData ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{
              width: '100%',
              maxWidth: getWidthStyle(layout.maxWidth),
              ...getMarginAuto(layout.alignment),
            }}
          >
            <div
              className={`grid gap-8 ${
                accordion.layout === 'two-columns'
                  ? 'grid-cols-1 lg:grid-cols-2'
                  : 'grid-cols-1'
              }`}
            >
              {/* Left Accordion */}
              {accordion.leftAccordionData &&
                accordion.leftAccordionData.length > 0 && (
                  <motion.div variants={fadeInUp}>
                    <Collapse
                      bordered={false}
                      activeKey={leftActiveKeys}
                      onChange={setLeftActiveKeys}
                      expandIcon={({ isActive }) => (
                        <CustomExpandIcon isActive={isActive} />
                      )}
                      className="bg-transparent"
                      items={getItemStyle(
                        accordion.leftAccordionData,
                        leftActiveKeys
                      )}
                    />
                  </motion.div>
                )}

              {/* Right Accordion */}
              {accordion.rightAccordionData &&
                accordion.rightAccordionData.length > 0 && (
                  <motion.div variants={fadeInUp}>
                    <Collapse
                      bordered={false}
                      activeKey={rightActiveKeys}
                      onChange={setRightActiveKeys}
                      expandIcon={({ isActive }) => (
                        <CustomExpandIcon isActive={isActive} />
                      )}
                      className="bg-transparent"
                      items={getItemStyle(
                        accordion.rightAccordionData,
                        rightActiveKeys
                      )}
                    />
                  </motion.div>
                )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#6b7280',
            }}
          >
            <p>No FAQ content available.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FAQSection;
