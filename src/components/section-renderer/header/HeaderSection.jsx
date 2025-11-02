'use client';

import React, { useState } from 'react';
import { Button } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { buttonHover, buttonTap } from '@/utils/constants/animationVariants';
import { scrollToId } from '@/utils/helpers/scrollToId';
import { getImageUrl } from '@/utils/helpers';
import NavigationMenu from './NavigationMenu';
import MobileMenu from './MobileMenu';
import { ArrowRight, Phone } from 'lucide-react';
import AppImage from '@/components/common/AppImage';

const HeaderSection = ({ section, isPreview = false }) => {
  const [openMobileMenu, setOpenMobileMenu] = useState(false);

  const onClose = () => {
    setOpenMobileMenu(false);
  };

  const data = section?.data || {};
  const sectionID = section?.template?.slug;
  const logo = data?.logo || {};
  const heroText = data?.heroText || {};
  const buttons = data?.buttons || {};
  const navigation = data?.navigation || {};

  // Section container styles
  const sectionStyle = {
    fontFamily: data?.fontFamily || 'inherit',
    fontSize: `${data?.fontSize || 16}px`,
    backgroundColor: data?.backgroundColor || '#e5eaee',
    ...(data?.backgroundType === 'gradient' && {
      background: `linear-gradient(${data?.gradientDirection || 'to bottom'}, ${
        data?.backgroundColor || '#e5eaee'
      }, ${data?.backgroundGradientTo || '#e5eaee'})`,
    }),
    color: data?.textColor || '#000000',
    paddingTop: `${data?.paddingTop || 16}px`,
    paddingBottom: `${data?.paddingBottom || 16}px`,
    paddingLeft: `${data?.paddingLeft || 16}px`,
    paddingRight: `${data?.paddingRight || 16}px`,
    marginTop: `${data?.marginTop || 0}px`,
    marginBottom: `${data?.marginBottom || 0}px`,
  };

  // Content container styles
  const containerStyle = {
    maxWidth: `${data?.maxWidth || 1200}px`,
    margin: '0 auto',
  };

  // Logo styles
  const logoStyle = {
    width: `${logo?.width || 190}px`,
    height: `${logo?.height || 95}px`,
    padding: `${logo?.paddingY || 4}px ${logo?.paddingX || 2}px`,
  };

  // Hero text styles
  const heroTextStyle = {
    color: heroText?.color || '#1f2937',
    fontSize: `${heroText?.fontSize || 26}px`,
    fontWeight: heroText?.fontWeight || '600',
    textAlign: heroText?.alignment || 'center',
    lineHeight: '1.2',
  };

  // Button container styles
  const buttonContainerStyle = {
    maxWidth: '400px',
  };

  // Quote button styles
  const quoteButtonStyle = {
    background: buttons?.quoteButton?.backgroundColor
      ? `linear-gradient(to right, ${buttons?.quoteButton?.backgroundColor}, ${
          buttons?.quoteButton?.gradientTo ||
          buttons?.quoteButton?.backgroundColor
        })`
      : 'linear-gradient(to right, #003262, #004898)',
    color: buttons?.quoteButton?.textColor || '#ffffff',
  };

  // Phone button styles
  const phoneButtonStyle = {
    background: buttons?.phoneButton?.backgroundColor
      ? `linear-gradient(to right, ${buttons?.phoneButton?.backgroundColor}, ${
          buttons?.phoneButton?.gradientTo ||
          buttons?.phoneButton?.backgroundColor
        })`
      : 'linear-gradient(to right, #00a321, #00c853)',
    color: buttons?.phoneButton?.textColor || '#ffffff',
  };

  return (
    <header id={sectionID} style={sectionStyle} className="px-2.5">
      <section
        style={containerStyle}
        className="flex justify-between gap-8 pt-2"
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            scrollToId('contact');
          }}
          className="flex justify-center items-center bg-white flex-shrink-0 custom-shadow-2 rounded-lg"
        >
          <div style={logoStyle}>
            <AppImage
              src={getImageUrl(logo?.url) || '/tidal-colors-logo.png'}
              alt="Logo"
              width={logo?.width || 190}
              height={logo?.height || 95}
              className="object-contain w-full h-full"
            />
          </div>
        </Link>

        {/* Mobile Menu Button */}
        <Button
          type="primary"
          icon={<MenuOutlined style={{ fontSize: 20 }} />}
          onClick={() => setOpenMobileMenu(true)}
          className="sm:hidden flex items-center justify-center w-10 h-10 rounded-md bg-gradient-to-r from-[#003262] to-[#004898] text-white border-none"
        />

        {/* Desktop Content */}
        <div className="hidden sm:block flex-grow">
          <div className="flex flex-col lg:flex-row md:mb-2">
            {/* Hero Text */}
            {heroText?.text && (
              <h1
                style={heroTextStyle}
                className="flex-grow px-3 mb-1 leading-[1.1] xl:leading-none"
              >
                {heroText.text}
              </h1>
            )}

            {/* Buttons */}
            <div
              style={buttonContainerStyle}
              className="flex flex-col sm:flex-row justify-end items-center gap-3 w-full mx-auto lg:max-w-[350px] xl:max-w-[400px]"
            >
              {/* Quote Button */}
              {buttons?.quoteButton?.text && (
                <motion.a
                  href="#contact"
                  style={quoteButtonStyle}
                  className="flex items-center justify-center gap-2 h-9 lg:h-[42px] w-full rounded-md no-underline text-white text-[1rem] font-medium custom-shadow-1"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId('contact');
                  }}
                >
                  {buttons.quoteButton.text}
                  {buttons.quoteButton.showIcon && <ArrowRight size={20} />}
                </motion.a>
              )}

              {/* Phone Button */}
              {buttons?.phoneButton?.text && (
                <motion.a
                  href={`tel:${
                    buttons.phoneButton.phoneNumber || '+16788456864'
                  }`}
                  style={phoneButtonStyle}
                  className="flex items-center justify-center gap-2 h-9 lg:h-[42px] w-full rounded-md no-underline text-white text-[1rem] font-medium custom-shadow-1"
                  whileHover={buttonHover}
                  whileTap={buttonTap}
                >
                  {buttons.phoneButton.text}
                  {buttons.phoneButton.showIcon && (
                    <Phone size={15} fill="white" className="scale-x-[-1]" />
                  )}
                </motion.a>
              )}
            </div>
          </div>

          {/* Navigation */}
          {navigation?.items?.length > 0 && (
            <div className="hidden md:block">
              <NavigationMenu navigation={navigation} />
            </div>
          )}

          <MobileMenu
            openMobileMenu={openMobileMenu}
            onClose={onClose}
            navigation={navigation}
            buttons={buttons}
          />
        </div>
      </section>

      {/* Mobile Navigation */}
      {navigation?.items?.length > 0 && (
        <div className="hidden sm:block md:hidden px-2.5">
          <NavigationMenu navigation={navigation} />
        </div>
      )}

      {/* Mobile Hero Text */}
      {heroText?.text && (
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            color: heroText?.color || '#1f2937',
            fontSize: `${(heroText?.fontSize || 26) * 0.7}px`,
            fontWeight: heroText?.fontWeight || '600',
          }}
          className="block sm:hidden text-center mt-3 tracking-tight leading-tight font-bold px-4"
        >
          {heroText.text}
        </motion.h1>
      )}
    </header>
  );
};

export default HeaderSection;
