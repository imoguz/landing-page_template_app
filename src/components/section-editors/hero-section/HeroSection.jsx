import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import SectionLayoutSettings from '../common-settings/SectionLayoutSettings';
import HeroContentSettings from './HeroContentSettings';
import SliderSettings from './SliderSettings';
import FeatureCardsSettings from './FeatureCardsSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import SectionHeaderSettings from '../common-settings/SectionHeaderSettings';

const HeroSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [sliderImageStates, setSliderImageStates] = useState({});

  const initialValues = useMemo(
    () => ({
      isActive: section.isActive,
      title: section.title || '',

      // Colors & Background
      backgroundColor:
        normalizeColor(section.data?.backgroundColor) || '#e5eaee',
      textColor: normalizeColor(section.data?.textColor) || '#112d4e',
      backgroundType: section.data?.backgroundType || 'solid',
      backgroundGradientTo: normalizeColor(section.data?.backgroundGradientTo),
      gradientDirection: section.data?.gradientDirection || 'to right',

      // Typography
      fontFamily: section.data?.fontFamily || DEFAULT_FONT.value,
      fontSize: Number(section.data?.fontSize) || DEFAULT_FONTSIZE,

      // Layout & Spacing
      maxWidth: section.data?.maxWidth ? Number(section.data.maxWidth) : 1280,
      marginTop:
        section.data?.marginTop ?? SPACING_OPTIONS.marginTop.defaultValue,
      marginBottom:
        section.data?.marginBottom ?? SPACING_OPTIONS.marginBottom.defaultValue,
      paddingTop:
        section.data?.paddingTop ?? SPACING_OPTIONS.paddingTop.defaultValue,
      paddingBottom:
        section.data?.paddingBottom ??
        SPACING_OPTIONS.paddingBottom.defaultValue,
      paddingLeft:
        section.data?.paddingLeft ?? SPACING_OPTIONS.paddingLeft.defaultValue,
      paddingRight:
        section.data?.paddingRight ?? SPACING_OPTIONS.paddingRight.defaultValue,

      // Animation
      animationType: section.data?.animationType || DEFAULT_ANIMATION.value,

      // Header
      header: {
        eyebrow: {
          text:
            section.data?.header?.eyebrow?.text ||
            "Atlanta's #1 for DTF, Embroidery & Screen Printed Tees",
          color:
            normalizeColor(section.data?.header?.eyebrow?.color) || '#004898',
          fontSize: Number(section.data?.header?.eyebrow?.fontSize) || 16,
          fontWeight: section.data?.header?.eyebrow?.fontWeight || '600',
          maxWidth: section.data?.header?.eyebrow?.maxWidth,
          alignment: section.data?.header?.eyebrow?.alignment || 'left',
          marginTop: section.data?.header?.eyebrow?.marginTop || 0,
          marginBottom: section.data?.header?.eyebrow?.marginBottom || 8,
        },
        title: {
          text:
            section.data?.header?.title?.text ||
            'Custom T-Shirt & Apparel Printing',
          color:
            normalizeColor(section.data?.header?.title?.color) || '#112d4e',
          fontSize: Number(section.data?.header?.title?.fontSize) || 48,
          fontWeight: section.data?.header?.title?.fontWeight || '700',
          htmlElement: section.data?.header?.title?.htmlElement || 'h1',
          maxWidth: section.data?.header?.title?.maxWidth,
          alignment: section.data?.header?.title?.alignment || 'left',
          marginTop: section.data?.header?.title?.marginTop || 0,
          marginBottom: section.data?.header?.title?.marginBottom || 16,
        },
        subtitle: {
          text:
            section.data?.header?.subtitle?.text ||
            '✨ Screen Printing, DTF Transfers, Embroidery, Towels, Blankets & More\n💰 Wholesale Prices | Bulk Discounts | No Minimums | No Setup Fee',
          color:
            normalizeColor(section.data?.header?.subtitle?.color) || '#112d4e',
          fontSize: Number(section.data?.header?.subtitle?.fontSize) || 18,
          fontWeight: section.data?.header?.subtitle?.fontWeight || '400',
          maxWidth: section.data?.header?.subtitle?.maxWidth,
          alignment: section.data?.header?.subtitle?.alignment || 'left',
          marginTop: section.data?.header?.subtitle?.marginTop || 0,
          marginBottom: section.data?.header?.subtitle?.marginBottom || 0,
        },
        alignment: section.data?.header?.alignment || 'left',
      },

      // Hero Content
      heroContent: {
        features: section.data?.heroContent?.features || [
          {
            id: 'feature-1',
            title: 'Fast Turnaround',
            description: 'Quick production times to meet your deadlines',
            icon: '🚀',
            iconColor: '#77b255',
          },
          {
            id: 'feature-2',
            title: 'Premium Quality',
            description: 'High-quality materials and printing techniques',
            icon: '⭐',
            iconColor: '#77b255',
          },
          {
            id: 'feature-3',
            title: 'Expert Support',
            description: 'Knowledgeable team to guide your project',
            icon: '👨‍💼',
            iconColor: '#77b255',
          },
        ],
        buttons: {
          primary: {
            text:
              section.data?.heroContent?.buttons?.primary?.text ||
              'Get a Free Quote',
            link:
              section.data?.heroContent?.buttons?.primary?.link || '#contact',
            backgroundColor:
              normalizeColor(
                section.data?.heroContent?.buttons?.primary?.backgroundColor
              ) || '#003262',
            backgroundGradientTo:
              normalizeColor(
                section.data?.heroContent?.buttons?.primary
                  ?.backgroundGradientTo
              ) || '#004898',
            textColor:
              normalizeColor(
                section.data?.heroContent?.buttons?.primary?.textColor
              ) || '#ffffff',
            showIcon:
              section.data?.heroContent?.buttons?.primary?.showIcon ?? true,
            icon:
              section.data?.heroContent?.buttons?.primary?.icon || 'ArrowRight',
          },
          secondary: {
            text:
              section.data?.heroContent?.buttons?.secondary?.text ||
              'Call Us Now',
            link:
              section.data?.heroContent?.buttons?.secondary?.link ||
              'tel:+16788456864',
            backgroundColor:
              normalizeColor(
                section.data?.heroContent?.buttons?.secondary?.backgroundColor
              ) || '#00a321',
            backgroundGradientTo:
              normalizeColor(
                section.data?.heroContent?.buttons?.secondary
                  ?.backgroundGradientTo
              ) || '#00c853',
            textColor:
              normalizeColor(
                section.data?.heroContent?.buttons?.secondary?.textColor
              ) || '#ffffff',
            showIcon:
              section.data?.heroContent?.buttons?.secondary?.showIcon ?? true,
            icon:
              section.data?.heroContent?.buttons?.secondary?.icon || 'Phone',
          },
        },
      },

      // Cards Data (CardsSettings için)
      slider:
        section.data?.slider?.map((slide, index) => ({
          ...slide,
          image: slide.image || null,
          _id: slide.id || `card-${index}`,
        })) || [],

      sliderConfig: section.data?.sliderConfig || {
        autoplay: true,
        autoplayDelay: 3000,
        showNavigation: true,
        showPagination: true,
        borderRadius: 16,
        shadow: 'xl',
        backgroundColor: '#ffffff',
        animationType: DEFAULT_ANIMATION.value,
      },

      // Feature Cards
      featureCards: {
        showFeatureCards: section.data?.featureCards?.showFeatureCards ?? true,
        backgroundColor:
          normalizeColor(section.data?.featureCards?.backgroundColor) ||
          '#f5f5f5',
        topBackgroundColor:
          normalizeColor(section.data?.featureCards?.topBackgroundColor) ||
          '#e5eaee',
        cards: section.data?.featureCards?.cards || [
          {
            id: 'card-1',
            frontTitle: 'Screen Printing',
            frontDesc: 'Traditional printing for large orders',
            backTitle: 'Screen Printing Details',
            backDesc: 'Perfect for bulk orders with consistent quality',
            image: '/screen-printing.jpg',
            buttonText: 'Get a Free Quote',
          },
        ],
        gridConfig: section.data?.featureCards?.gridConfig || {
          xs: 2,
          sm: 2,
          md: 2,
          lg: 4,
          gapX: 16,
          gapY: 16,
        },
      },
    }),
    [section]
  );

  useEffect(() => {
    const initialCardStates = {};
    section.data?.slider?.forEach((card, index) => {
      const cardId = card.id || `card-${index}`;
      initialCardStates[cardId] = createImageState(
        card.image?.url || card.image
      );
    });

    setSliderImageStates(initialCardStates);
    setHasUnsavedChanges(false);
    setFormValues(initialValues);
    setIsPreviewMode(false);
  }, [section._id]);

  const handleFormChange = useCallback(
    (changedValues, allValues) => {
      setFormValues(allValues);

      const hasImageChanges = Object.values(sliderImageStates).some(
        (state) => state.status !== IMAGE_STATUS.IDLE
      );

      const hasFormChanges =
        JSON.stringify(allValues) !== JSON.stringify(initialValues);
      setHasUnsavedChanges(hasFormChanges || hasImageChanges);
    },
    [initialValues, sliderImageStates]
  );

  const handleSliderImageChange = useCallback((cardId, imageState) => {
    setSliderImageStates((prev) => ({
      ...prev,
      [cardId]: imageState,
    }));
    setHasUnsavedChanges(true);
  }, []);

  const handleSliderImageRemove = useCallback((cardId) => {
    setSliderImageStates((prev) => ({
      ...prev,
      [cardId]: createImageState(null, IMAGE_STATUS.REMOVE),
    }));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      const cardsData = values.slider.map((card, index) => {
        const cardId = card._id || card.id;
        const imageState = sliderImageStates[cardId];

        return {
          id: cardId,
          image:
            imageState?.status === IMAGE_STATUS.REMOVE
              ? null
              : imageState?.file
              ? 'UPLOAD_NEW'
              : card.image,
        };
      });

      return {
        header: values.header,
        backgroundColor: values.backgroundColor,
        textColor: values.textColor,
        fontFamily: values.fontFamily,
        fontSize: values.fontSize,
        backgroundType: values.backgroundType,
        backgroundGradientTo: values.backgroundGradientTo,
        gradientDirection: values.gradientDirection,
        maxWidth: values.maxWidth,
        marginTop: values.marginTop,
        marginBottom: values.marginBottom,
        paddingTop: values.paddingTop,
        paddingBottom: values.paddingBottom,
        paddingLeft: values.paddingLeft,
        paddingRight: values.paddingRight,
        animationType: values.animationType,
        heroContent: values.heroContent,
        sliderConfig: values.sliderConfig,
        slider: cardsData,
        featureCards: values.featureCards,
      };
    },
    [sliderImageStates]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      // Prepare cards data
      const cardsData = values.slider.map((card, index) => {
        const cardId = card._id || card.id;
        const imageState = sliderImageStates[cardId];

        let imageValue = card.image;

        if (imageState?.status === IMAGE_STATUS.REMOVE) {
          imageValue = null;
        } else if (imageState?.file) {
          imageValue = 'UPLOAD_NEW';
        }

        return {
          id: cardId,
          image: imageValue,
        };
      });

      const data = {
        header: values.header,
        backgroundColor: values.backgroundColor,
        textColor: values.textColor,
        fontFamily: values.fontFamily,
        fontSize: values.fontSize,
        backgroundType: values.backgroundType,
        backgroundGradientTo: values.backgroundGradientTo,
        gradientDirection: values.gradientDirection,
        maxWidth: values.maxWidth,
        marginTop: values.marginTop,
        marginBottom: values.marginBottom,
        paddingTop: values.paddingTop,
        paddingBottom: values.paddingBottom,
        paddingLeft: values.paddingLeft,
        paddingRight: values.paddingRight,
        animationType: values.animationType,
        heroContent: values.heroContent,
        slider: cardsData,
        sliderConfig: values.sliderConfig,
        featureCards: values.featureCards,
      };

      formData.append('data', JSON.stringify(data));

      // Add image files to FormData
      values.slider.forEach((card, index) => {
        const cardId = card._id || card.id;
        const imageState = sliderImageStates[cardId];

        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`slider_${index}`, imageState.file);
        }
      });

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Hero section updated successfully!');

      const resetCardStates = {};
      Object.keys(sliderImageStates).forEach((cardId) => {
        resetCardStates[cardId] = createImageState(
          sliderImageStates[cardId].url,
          IMAGE_STATUS.IDLE
        );
      });
      setSliderImageStates(resetCardStates);

      setHasUnsavedChanges(false);
    } catch (error) {
      const errorMessage = error?.data?.message || 'Failed to update section';
      notify.error('Error', errorMessage);
    }
  };

  const handleSaveClick = useCallback(() => {
    form.submit();
  }, [form]);

  const handleDiscardClick = useCallback(() => {
    form.resetFields();
    form.setFieldsValue(initialValues);

    // Reset image states
    const resetCardStates = {};
    initialValues.cards.forEach((card) => {
      const cardId = card._id || card.id;
      resetCardStates[cardId] = createImageState(card.image?.url || card.image);
    });
    setSliderImageStates(resetCardStates);

    setHasUnsavedChanges(false);
    notify.info(
      'Changes Discarded',
      'Your unsaved changes have been discarded.'
    );
  }, [form, initialValues]);

  const handlePreview = useCallback(() => {
    const currentValues = form.getFieldsValue();
    const previewSectionData = preparePreviewData(currentValues);

    setPreviewData(previewSectionData);
    setIsPreviewMode(true);
  }, [form, preparePreviewData]);

  const handleEdit = useCallback(() => {
    setIsPreviewMode(false);
    setPreviewData(null);
  }, []);

  const previewSection = useMemo(
    () => ({
      ...section,
      data: previewData,
      isActive: true,
    }),
    [section, previewData]
  );

  return (
    <div className="space-y-3 px-6">
      <SaveDiscardBar
        hasUnsavedChanges={hasUnsavedChanges}
        onSave={handleSaveClick}
        onDiscard={handleDiscardClick}
        isLoading={isLoading}
      />

      <Button
        color="primary"
        variant="filled"
        size="small"
        icon={isPreviewMode ? <EditOutlined /> : <EyeOutlined />}
        onClick={isPreviewMode ? handleEdit : handlePreview}
        className="absolute top-2 right-12 rounded-full"
      >
        {isPreviewMode ? 'Return To Edit' : 'Preview Section'}
      </Button>

      {isPreviewMode ? (
        <SectionRenderer
          section={previewSection}
          isPreview={true}
          projectId={projectId}
        />
      ) : (
        <Form
          form={form}
          layout="vertical"
          initialValues={initialValues}
          onFinish={handleSave}
          onValuesChange={handleFormChange}
          className="space-y-6"
        >
          <Divider className="divider-style pt-1">General Settings</Divider>
          <SectionLayoutSettings form={form} />

          <Divider className="divider-style pt-4">Header Settings</Divider>
          <SectionHeaderSettings form={form} />

          <Divider className="divider-style pt-4">
            Hero Content Settings
          </Divider>
          <HeroContentSettings form={form} />

          <Divider className="divider-style pt-4">Cards Settings</Divider>
          <SliderSettings
            form={form}
            sliderImageStates={sliderImageStates}
            onSliderImageChange={handleSliderImageChange}
            onSliderImageRemove={handleSliderImageRemove}
          />

          <Divider className="divider-style pt-4">
            Feature Cards Settings
          </Divider>
          <FeatureCardsSettings form={form} />
        </Form>
      )}
    </div>
  );
};

export default HeroSection;
