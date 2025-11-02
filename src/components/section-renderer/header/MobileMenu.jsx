'use client';

import { Drawer } from 'antd';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { buttonHover, buttonTap } from '@/utils/constants/animationVariants';
import { scrollToId } from '@/utils/helpers/scrollToId';

const MobileMenu = ({ openMobileMenu, onClose, navigation, buttons }) => {
  const items = navigation?.items || [];

  const drawerStyle = {
    backgroundColor: navigation?.backgroundColor || '#e5eaee',
    color: navigation?.textColor || '#000000',
  };

  const linkStyle = {
    color: navigation?.textColor || '#003262',
    fontSize: `${navigation?.fontSize || 16}px`,
    fontWeight: navigation?.fontWeight || '600',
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
    <Drawer
      placement="left"
      width="80%"
      onClose={onClose}
      open={openMobileMenu}
      style={drawerStyle}
      styles={{
        body: { padding: '1rem' },
      }}
    >
      <nav className="flex flex-col gap-3 mb-8">
        {items.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            onClick={onClose}
            style={linkStyle}
            className="block w-full px-4 py-2 rounded-md bg-white custom-shadow-2 text-base font-semibold hover:bg-[#003262] hover:text-white transition-all duration-300"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-3 w-full">
        {/* Quote Button */}
        {buttons?.quoteButton?.text && (
          <motion.a
            href="#contact"
            style={quoteButtonStyle}
            className="flex items-center justify-center gap-2 h-[45px] w-full rounded-md no-underline text-white text-[1rem] font-medium custom-shadow-1"
            whileHover={buttonHover}
            whileTap={buttonTap}
            onClick={(e) => {
              e.preventDefault();
              scrollToId('contact');
              onClose();
            }}
          >
            {buttons.quoteButton.text}
            {buttons.quoteButton.showIcon && <ArrowRight size={20} />}
          </motion.a>
        )}

        {/* Phone Button */}
        {buttons?.phoneButton?.text && (
          <motion.a
            href={`tel:${buttons.phoneButton.phoneNumber || '+16788456864'}`}
            style={phoneButtonStyle}
            className="flex items-center justify-center gap-2 h-[45px] w-full rounded-md no-underline text-white text-[1rem] font-medium custom-shadow-1"
            whileHover={buttonHover}
            whileTap={buttonTap}
            onClick={onClose}
          >
            {buttons.phoneButton.text}
            {buttons.phoneButton.showIcon && (
              <Phone size={15} fill="white" className="scale-x-[-1]" />
            )}
          </motion.a>
        )}
      </div>
    </Drawer>
  );
};

export default MobileMenu;
