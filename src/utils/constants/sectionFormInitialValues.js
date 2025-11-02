import { normalizeColor } from '../helpers';
import { DEFAULT_FONT, DEFAULT_ANIMATION, DEFAULT_FONTSIZE } from '../options';

// Default layout values
export const getSectionLayoutDefaultValues = (section) => ({
  // Colors & Background
  backgroundColor: normalizeColor(
    section.data?.layout?.backgroundColor,
    '#ffffff'
  ),
  textColor: normalizeColor(section.data?.layout?.textColor, '#283237'),
  backgroundType: section.data?.layout?.backgroundType || 'solid',
  backgroundGradientTo: normalizeColor(
    section.data?.layout?.backgroundGradientTo,
    '#eff6ff'
  ),
  gradientDirection: section.data?.layout?.gradientDirection || 'to bottom',

  // Typography
  fontFamily: section.data?.layout?.fontFamily || DEFAULT_FONT,
  fontSize: Number(section.data?.fontSize) || DEFAULT_FONTSIZE,

  // Layout & Spacing
  maxWidth: section.data?.layout?.maxWidth ?? null,
  marginTop: section.data?.layout?.marginTop ?? 0,
  marginBottom: section.data?.layout?.marginBottom ?? 12,
  paddingX: section.data?.layout?.paddingBottom ?? 12,
  paddingY: section.data?.layout?.paddingY ?? 12,

  // Animation
  animationType: section.data?.layout?.animationType || DEFAULT_ANIMATION.value,
});

// Default header values
export const getSectionHeaderDefaultValues = (section) => ({
  // Eyebrow
  eyebrow: {
    text: section.data?.header?.eyebrow?.text || '',
    color: normalizeColor(section.data?.header?.eyebrow?.color, '#001275'),
    fontSize: Number(section.data?.header?.eyebrow?.fontSize) || 14,
    fontWeight: section.data?.header?.eyebrow?.fontWeight || 400,
    maxWidth: section.data?.header?.eyebrow?.maxWidth ?? null,
    alignment: section.data?.header?.eyebrow?.alignment || 'center',
    marginBottom: section.data?.header?.eyebrow?.marginBottom ?? 8,
  },
  // Main title
  title: {
    text: section.data?.header?.title?.text || '',
    color: normalizeColor(section.data?.header?.title?.color, '#082680'),
    fontSize: Number(section.data?.header?.title?.fontSize) || 36,
    fontWeight: section.data?.header?.title?.fontWeight || 700,
    htmlElement: section.data?.header?.title?.htmlElement || 'h2',
    maxWidth: section.data?.header?.title?.maxWidth ?? null,
    alignment: section.data?.header?.title?.alignment || 'center',
    marginBottom: section.data?.header?.title?.marginBottom ?? 20,
  },
  // Subtitle
  subtitle: {
    text: section.data?.header?.subtitle?.text || '',
    color: normalizeColor(section.data?.header?.subtitle?.color, '#082680'),
    fontSize: Number(section.data?.header?.subtitle?.fontSize) || 18,
    fontWeight: section.data?.header?.subtitle?.fontWeight || 400,
    maxWidth: section.data?.header?.subtitle?.maxWidth ?? null,
    alignment: section.data?.header?.subtitle?.alignment || 'center',
    marginBottom: section.data?.header?.title?.marginBottom ?? 20,
  },
  // layout
  layout: {
    maxWidth: section.data?.header?.layout?.maxWidth ?? null,
    borderRadius: Number(section.data?.header?.layout?.borderRadius) ?? 8,
    alignment: section.data?.header?.layout?.alignment || 'center',
    backgroundColor: normalizeColor(
      section.data?.header?.layout?.backgroundColor,
      '#ffffff'
    ),
    paddingX: Number(section.data?.header?.layout?.paddingX) ?? 16,
    paddingY: Number(section.data?.header?.layout?.paddingY) ?? 12,
    marginTop: Number(section.data?.header?.layout?.marginTop) ?? 0,
    marginBottom: Number(section.data?.header?.layout?.marginBottom) ?? 20,
    boxShadow: section.data?.header?.layout?.boxShadow || 'none',
    borderWidth: Number(section.data?.header?.layout?.borderWidth) ?? 0,
    borderColor: normalizeColor(
      section.data?.header?.layout?.borderColor,
      '#ffffff'
    ),
  },
});

// Default initial values for Highlight Box
export const getHighlightBoxDefaultValues = (section) => ({
  showHighlight: section.data?.highlightBox?.showHighlight ?? true,

  layout: {
    maxWidth: section.data?.highlightBox?.layout?.maxWidth ?? 900,
    alignment: section.data?.highlightBox?.layout?.alignment || 'center',
    backgroundColor: normalizeColor(
      section.data?.highlightBox?.layout?.backgroundColor,
      '#ffffff'
    ),
    paddingX: Number(section.data?.highlightBox?.layout?.paddingX) ?? 24,
    paddingY: Number(section.data?.highlightBox?.layout?.paddingY) ?? 24,
    marginTop: Number(section.data?.highlightBox?.layout?.marginTop) ?? 0,
    marginBottom:
      Number(section.data?.highlightBox?.layout?.marginBottom) ?? 16,
    boxShadow: section.data?.highlightBox?.layout?.boxShadow || 'medium',
    borderWidth: Number(section.data?.highlightBox?.layout?.borderWidth) ?? 1,
    borderRadius:
      Number(section.data?.highlightBox?.layout?.borderRadius) ?? 12,
    borderColor: normalizeColor(
      section.data?.highlightBox?.layout?.borderColor,
      '#f5f5f5'
    ),
    animationType:
      section.data?.highlightBox?.layout?.animationType ||
      DEFAULT_ANIMATION.value,
  },

  mainText: {
    text: section.data?.highlightBox?.mainText?.text || '',
    color: normalizeColor(
      section.data?.highlightBox?.mainText?.color,
      '#023047'
    ),
    fontSize: Number(section.data?.highlightBox?.mainText?.fontSize) || 16,
    fontWeight: section.data?.highlightBox?.mainText?.fontWeight || 400,
    maxWidth: section.data?.highlightBox?.mainText?.maxWidth,
    alignment: section.data?.highlightBox?.mainText?.alignment || 'center',
    marginBottom:
      Number(section.data?.highlightBox?.mainText?.marginBottom) ?? 12,
  },

  calloutText: {
    text: section.data?.highlightBox?.calloutText?.text || '',
    color: normalizeColor(
      section.data?.highlightBox?.calloutText?.color,
      '#023047'
    ),
    fontSize: Number(section.data?.highlightBox?.calloutText?.fontSize) || 16,
    fontWeight: section.data?.highlightBox?.calloutText?.fontWeight || 400,
    backgroundColor: normalizeColor(
      section.data?.highlightBox?.calloutText?.backgroundColor,
      '#FEFCE8'
    ),
    borderRadius:
      Number(section.data?.highlightBox?.calloutText?.borderRadius) ?? 6,
    maxWidth: section.data?.highlightBox?.calloutText?.maxWidth,
    alignment: section.data?.highlightBox?.calloutText?.alignment || 'left',
    paddingX: Number(section.data?.highlightBox?.calloutText?.paddingX) ?? 16,
    paddingY: Number(section.data?.highlightBox?.calloutText?.paddingY) ?? 12,
    borderLeftWidth:
      Number(section.data?.highlightBox?.calloutText?.borderLeftWidth) || 12,
    borderColor: normalizeColor(
      section.data?.highlightBox?.calloutText?.borderColor,
      '#FACC15'
    ),
  },
});

// Default initial values for Featured Cards Section
export const getFormFeaturedCardSectionDefaultValues = (section) => ({
  isActive: section.isActive,
  title: section.title || '',

  // Adding Shared Settings
  layout: getSectionLayoutDefaultValues(section),
  header: getSectionHeaderDefaultValues(section),
  highlightBox: getHighlightBoxDefaultValues(section),

  // Cards Styling
  cardsStyle: {
    cardsAnimationType:
      section.data?.cardsStyle?.cardsAnimationType || DEFAULT_ANIMATION.value,
    boxShadow: section.data?.cardsStyle?.boxShadow || 'medium',
    title: {
      color: normalizeColor(section.data?.cardsStyle?.title?.color, '#023E8A'),
      fontSize: section.data?.cardsStyle?.title?.fontSize || 19,
      fontWeight: section.data?.cardsStyle?.title?.fontWeight || 600,
      textAlign: section.data?.cardsStyle?.title?.textAlign || 'center',
    },
    subtitle: {
      color: normalizeColor(
        section.data?.cardsStyle?.subtitle?.color,
        '#324a6d'
      ),
      fontSize: section.data?.cardsStyle?.subtitle?.fontSize || 15,
      fontWeight: section.data?.cardsStyle?.subtitle?.fontWeight || 500,
      textAlign: section.data?.cardsStyle?.subtitle?.textAlign || 'center',
    },
    description: {
      color: normalizeColor(
        section.data?.cardsStyle?.description?.color,
        '#324a6d'
      ),
      fontSize: section.data?.cardsStyle?.description?.fontSize || 15,
      fontWeight: section.data?.cardsStyle?.description?.fontWeight || 400,
      textAlign: section.data?.cardsStyle?.description?.textAlign || 'center',
    },
    numberBadge: {
      showNumberBadge:
        section.data?.cardsStyle?.numberBadge?.showNumberBadge || false,
      backgroundType:
        section.data?.cardsStyle?.numberBadge?.backgroundType || 'gradient',
      backgroundColor: normalizeColor(
        section.data?.cardsStyle?.numberBadge?.backgroundColor,
        '#0094d8'
      ),
      backgroundGradientTo: normalizeColor(
        section.data?.cardsStyle?.numberBadge?.backgroundGradientTo,
        '#29c3f3'
      ),
      gradientDirection:
        section.data?.cardsStyle?.numberBadge?.gradientDirection || 'to right',
      textColor: normalizeColor(
        section.data?.cardsStyle?.numberBadge?.textColor,
        '#ffffff'
      ),
      fontSize: section.data?.cardsStyle?.numberBadge?.fontSize || 48,
      fontWeight: section.data?.cardsStyle?.numberBadge?.fontWeight || 900,
      padding: section.data?.cardsStyle?.numberBadge?.padding || 16,
    },
  },

  // Cards Data
  cards:
    section.data?.cards?.map((card, index) => ({
      ...card,
      image: card.image || null,
      _id: card.id || `card-${index}`,
    })) || [],

  // Grid Configuration
  gridConfig: section.data?.gridConfig || {
    xs: 24,
    sm: 12,
    md: 8,
    lg: 6,
    gutterX: 24,
    gutterY: 32,
  },
});

// Default initial values for FAQ Section
export const getFormFAQSectionDefaultValues = (section) => ({
  isActive: section.isActive,
  title: section.title || '',

  // Shared settings
  layout: getSectionLayoutDefaultValues(section),
  header: getSectionHeaderDefaultValues(section),
  highlightBox: getHighlightBoxDefaultValues(section),

  // Accordion Settings
  accordion: {
    layout: section.data?.accordion?.layout || 'two-columns',
    leftAccordionData: section.data?.accordion?.leftAccordionData || [
      {
        key: '1',
        label: 'What are the admission requirements?',
        children: 'Our admission process focuses on...',
      },
    ],
    rightAccordionData: section.data?.accordion?.rightAccordionData || [
      {
        key: '1',
        label: 'What is the tuition fee?',
        children: 'We offer competitive pricing...',
      },
    ],
    panelStyle: {
      background: normalizeColor(
        section.data?.accordion?.panelStyle?.background || '#ffffffe5'
      ),
      borderRadius: section.data?.accordion?.panelStyle?.borderRadius || 12,
      borderColor: normalizeColor(
        section.data?.accordion?.panelStyle?.borderColor || '#e5e7eb'
      ),
      boxShadow: section.data?.accordion?.panelStyle?.boxShadow || 'medium',
    },
    labelStyle: {
      activeColor: normalizeColor(
        section.data?.accordion?.labelStyle?.activeColor || '#ef4444'
      ),
      inactiveColor: normalizeColor(
        section.data?.accordion?.labelStyle?.inactiveColor || '#023168'
      ),
      fontSize: section.data?.accordion?.labelStyle?.fontSize || 16,
      fontWeight: section.data?.accordion?.labelStyle?.fontWeight || '600',
    },
    contentStyle: {
      color: normalizeColor(
        section.data?.accordion?.contentStyle?.color || '#324a6d'
      ),
      fontSize: section.data?.accordion?.contentStyle?.fontSize || 14,
      fontWeight: section.data?.accordion?.contentStyle?.fontWeight || '400',
    },
    expandIcon: {
      activeColor: normalizeColor(
        section.data?.accordion?.expandIcon?.activeColor || '#ef4444'
      ),
      inactiveColor: normalizeColor(
        section.data?.accordion?.expandIcon?.inactiveColor || '#2563eb'
      ),
    },
  },

  // Decorative Elements
  decorativeElements: {
    showTopCircle: section.data?.decorativeElements?.showTopCircle ?? true,
    showBottomCircle:
      section.data?.decorativeElements?.showBottomCircle ?? true,
    topCircleColor: normalizeColor(
      section.data?.decorativeElements?.topCircleColor || '#bfdbfe'
    ),
    bottomCircleColor: normalizeColor(
      section.data?.decorativeElements?.bottomCircleColor || '#c7d2fe'
    ),
  },
});

// Default initial values for Highlights Section
export const getFormHighlightsSectionDefaultValues = (section) => {
  // FEATURED CARDS PATTERN - images array'i güvenli şekilde oluştur
  let imagesData = [];

  if (Array.isArray(section.data?.images)) {
    // Eğer images array ise normal map işlemi
    imagesData = section.data.images.map((img, index) => ({
      ...img,
      image: img.image || null,
      _id: img.id || img._id || `image-${index}`,
      id: img.id || `image-${index}`,
      title: img.title || '',
      description: img.description || '',
    }));
  } else if (section.data?.images && typeof section.data.images === 'object') {
    // Eğer images object ise (eski yapı), boş array dön
    imagesData = [];
  }
  // Diğer durumlarda zaten boş array

  return {
    isActive: section.isActive,
    title: section.title || '',

    // Shared settings
    layout: getSectionLayoutDefaultValues(section),
    header: getSectionHeaderDefaultValues(section),
    highlightBox: getHighlightBoxDefaultValues(section),

    // Section Layout
    sectionLayout: section.data?.sectionLayout || 'accordion-right',

    // Accordion Settings
    accordion: {
      items: Array.isArray(section.data?.accordion?.items)
        ? section.data.accordion.items
        : [
            {
              key: 'item-1',
              label: 'Why Choose Us?',
              content: 'Detailed explanation of benefits...',
            },
          ],
      panelStyle: {
        backgroundColor: normalizeColor(
          section.data?.accordion?.panelStyle?.backgroundColor || '#f8f8f8e4'
        ),
        borderColor: normalizeColor(
          section.data?.accordion?.panelStyle?.borderColor || '#e5e7eb'
        ),
        borderRadius: section.data?.accordion?.panelStyle?.borderRadius || 4,
        padding: section.data?.accordion?.panelStyle?.padding || 16,
      },
      activeColor: normalizeColor(
        section.data?.accordion?.activeColor || '#ff4d4f'
      ),
      inactiveColor: normalizeColor(
        section.data?.accordion?.inactiveColor || '#023168'
      ),
      textSize: section.data?.accordion?.textSize || 16,
      fontWeight: section.data?.accordion?.fontWeight || 600,
    },

    // Image Grid Settings - FEATURED CARDS PATTERN
    images: imagesData, // Bu artık her zaman array

    imageGrid: {
      columns: section.data?.imageGrid?.columns || 2,
      gap: section.data?.imageGrid?.gap || 16,
      aspectRatio: section.data?.imageGrid?.aspectRatio || '3/4',
      enablePreview: section.data?.imageGrid?.enablePreview ?? true,
      borderRadius: section.data?.imageGrid?.borderRadius || 8,
      objectFit: section.data?.imageGrid?.objectFit || 'cover',
      showCaptions: section.data?.imageGrid?.showCaptions ?? false,
      captionsPosition: section.data?.imageGrid?.captionsPosition || 'center',
    },
  };
};
