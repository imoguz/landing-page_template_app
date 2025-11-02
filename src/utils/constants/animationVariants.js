// ----- BASIC ANIMATIONS -----
export const fadeInUp = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export const fadeInDown = {
  hidden: { y: -60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

// ----- SLIDE ANIMATIONS -----
export const slideInLeft = {
  hidden: { opacity: 0, x: -120 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 120 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

export const slideInUp = {
  hidden: { opacity: 0, y: 120 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

export const slideInDown = {
  hidden: { opacity: 0, y: -120 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
    },
  },
};

export const slideInLeftWithDelay = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.3,
      duration: 0.5,
    },
  },
};

// ----- SCALE ANIMATIONS -----
export const zoomIn = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export const zoomInRotate = {
  hidden: {
    opacity: 0,
    scale: 0.8,
    rotate: -10,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export const popIn = {
  hidden: {
    opacity: 0,
    scale: 0.5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 15,
    },
  },
};

// ----- SPRING ANIMATIONS -----
export const bounceIn = {
  hidden: {
    opacity: 0,
    scale: 0.3,
    y: 100,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15,
    },
  },
};

export const springIn = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 20,
    },
  },
};

// ----- STAGGER ANIMATIONS -----
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

export const staggerCards = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export const staggerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const staggerSlow = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.3,
    },
  },
};

export const staggerBounce = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

// ----- CARD SPECIFIC ANIMATIONS -----
export const cardSlideIn = {
  hidden: { x: -100, opacity: 0 },
  visible: (i) => ({
    x: 0,
    opacity: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
};

export const cardFadeIn = {
  hidden: { y: 40, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export const cardScaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
};

// ----- BUTTON ANIMATIONS -----
export const buttonHover = {
  scale: 1.05,
  transition: {
    type: 'spring',
    stiffness: 400,
    damping: 10,
  },
};

export const buttonTap = {
  scale: 0.98,
};

export const buttonPulse = {
  scale: [1, 1.05, 1],
  transition: {
    duration: 0.4,
    ease: 'easeInOut',
  },
};

// ----- LIST ANIMATIONS -----
export const listItemSlide = {
  hidden: {
    x: -40,
    opacity: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

export const listItemFade = {
  hidden: {
    y: 20,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

// ----- SPECIAL EFFECTS -----
export const floatIn = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 12,
    },
  },
};

export const flipIn = {
  hidden: {
    opacity: 0,
    rotateY: 90,
  },
  visible: {
    opacity: 1,
    rotateY: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export const glowIn = {
  hidden: {
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

// ----- NO ANIMATION -----
export const noAnimation = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

// ----- DEFAULT VALUES -----
export const DEFAULT_ANIMATION_VALUE = 'fadeInUp';

// ----- ANIMATION MAPPING -----
export const ANIMATION_VARIANTS_MAP = {
  // Basic
  fadeInUp,
  fadeIn,
  fadeInDown,

  // Slide
  slideInLeft,
  slideInRight,
  slideInUp,
  slideInDown,
  slideInLeftWithDelay,

  // Scale
  zoomIn,
  zoomInRotate,
  popIn,

  // Spring
  bounceIn,
  springIn,

  // Stagger
  staggerCards,
  staggerFast,
  staggerSlow,
  staggerBounce,
  staggerContainer,

  // Card Specific
  cardSlideIn,
  cardFadeIn,
  cardScaleIn,

  // Special Effects
  floatIn,
  flipIn,
  glowIn,

  // No Animation
  none: noAnimation,
};

// ----- HELPER FUNCTIONS -----
export const getAnimationVariant = (animationType) => {
  return ANIMATION_VARIANTS_MAP[animationType] || fadeInUp;
};

export const getStaggerVariant = (staggerDelay = 0.15, initialDelay = 0.1) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: initialDelay,
    },
  },
});

export const getCardAnimation = (animationType, index) => {
  const variant = getAnimationVariant(animationType);

  if (typeof variant.visible === 'function') {
    return {
      hidden: variant.hidden,
      visible: variant.visible(index),
    };
  }

  return variant;
};
