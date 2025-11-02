import { DEFAULT_ANIMATION_VALUE } from '../constants';

export const ANIMATION_OPTIONS = [
  // ----- BASIC ANIMATIONS -----
  {
    label: 'Fade In Up',
    value: 'fadeInUp',
    description: 'Elements fade in while moving up',
    category: 'basic',
    popularity: 'high',
  },
  {
    label: 'Fade In',
    value: 'fadeIn',
    description: 'Simple clean fade in effect',
    category: 'basic',
    popularity: 'high',
  },
  {
    label: 'Fade In Down',
    value: 'fadeInDown',
    description: 'Elements fade in while moving down',
    category: 'basic',
    popularity: 'medium',
  },

  // ----- SLIDE ANIMATIONS -----
  {
    label: 'Slide In Left',
    value: 'slideInLeft',
    description: 'Elements slide in from the left',
    category: 'slide',
    popularity: 'high',
  },
  {
    label: 'Slide In Right',
    value: 'slideInRight',
    description: 'Elements slide in from the right',
    category: 'slide',
    popularity: 'high',
  },
  {
    label: 'Slide In Up',
    value: 'slideInUp',
    description: 'Elements slide in from bottom',
    category: 'slide',
    popularity: 'medium',
  },
  {
    label: 'Slide In Down',
    value: 'slideInDown',
    description: 'Elements slide in from top',
    category: 'slide',
    popularity: 'medium',
  },

  // ----- SCALE ANIMATIONS -----
  {
    label: 'Zoom In',
    value: 'zoomIn',
    description: 'Elements scale up while fading in',
    category: 'scale',
    popularity: 'high',
  },
  {
    label: 'Pop In',
    value: 'popIn',
    description: 'Springy scale animation',
    category: 'scale',
    popularity: 'medium',
  },
  {
    label: 'Zoom In Rotate',
    value: 'zoomInRotate',
    description: 'Scale with slight rotation',
    category: 'scale',
    popularity: 'low',
  },

  // ----- SPRING ANIMATIONS -----
  {
    label: 'Bounce In',
    value: 'bounceIn',
    description: 'Playful bounce effect',
    category: 'spring',
    popularity: 'medium',
  },
  {
    label: 'Spring In',
    value: 'springIn',
    description: 'Smooth spring motion',
    category: 'spring',
    popularity: 'medium',
  },

  // ----- STAGGER ANIMATIONS -----
  {
    label: 'Stagger Cards',
    value: 'staggerCards',
    description: 'Cards animate one after another',
    category: 'stagger',
    popularity: 'high',
  },
  {
    label: 'Fast Stagger',
    value: 'staggerFast',
    description: 'Quick sequential animation',
    category: 'stagger',
    popularity: 'medium',
  },
  {
    label: 'Slow Stagger',
    value: 'staggerSlow',
    description: 'Slow sequential animation',
    category: 'stagger',
    popularity: 'medium',
  },
  {
    label: 'Stagger Bounce',
    value: 'staggerBounce',
    description: 'Stagger with bounce effect',
    category: 'stagger',
    popularity: 'low',
  },

  // ----- CARD ANIMATIONS -----
  {
    label: 'Card Slide In',
    value: 'cardSlideIn',
    description: 'Cards slide in with delay',
    category: 'cards',
    popularity: 'high',
  },
  {
    label: 'Card Fade In',
    value: 'cardFadeIn',
    description: 'Cards fade in sequentially',
    category: 'cards',
    popularity: 'medium',
  },
  {
    label: 'Card Scale In',
    value: 'cardScaleIn',
    description: 'Cards scale in one by one',
    category: 'cards',
    popularity: 'medium',
  },

  // ----- SPECIAL EFFECTS -----
  {
    label: 'Float In',
    value: 'floatIn',
    description: 'Light floating motion',
    category: 'special',
    popularity: 'medium',
  },
  {
    label: 'Flip In',
    value: 'flipIn',
    description: '3D flip animation',
    category: 'special',
    popularity: 'low',
  },
  {
    label: 'Glow In',
    value: 'glowIn',
    description: 'Smooth glow appearance',
    category: 'special',
    popularity: 'low',
  },

  // ----- NO ANIMATION ===
  {
    label: 'No Animation',
    value: 'none',
    description: 'Disable animations',
    category: 'none',
    popularity: 'medium',
  },
];

export const DEFAULT_ANIMATION = ANIMATION_OPTIONS.find(
  (opt) => opt.value === DEFAULT_ANIMATION_VALUE
);

export const ANIMATION_CATEGORIES = {
  basic: ANIMATION_OPTIONS.filter((opt) => opt.category === 'basic'),
  slide: ANIMATION_OPTIONS.filter((opt) => opt.category === 'slide'),
  scale: ANIMATION_OPTIONS.filter((opt) => opt.category === 'scale'),
  spring: ANIMATION_OPTIONS.filter((opt) => opt.category === 'spring'),
  stagger: ANIMATION_OPTIONS.filter((opt) => opt.category === 'stagger'),
  cards: ANIMATION_OPTIONS.filter((opt) => opt.category === 'cards'),
  special: ANIMATION_OPTIONS.filter((opt) => opt.category === 'special'),
  none: ANIMATION_OPTIONS.filter((opt) => opt.category === 'none'),
};

export const POPULAR_ANIMATIONS = ANIMATION_OPTIONS.filter(
  (opt) => opt.popularity === 'high'
);
