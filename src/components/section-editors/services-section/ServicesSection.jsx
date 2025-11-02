'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button, Row, Col } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import ServicesCardsSettings from './ServicesCardsSettings';
import ServicesLayoutSettings from './ServicesLayoutSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import SectionTitleSettings from '../common/SectionTitleSettings';

const ServicesSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [imageState, setImageState] = useState(createImageState());

  const initialValues = useMemo(
    () => ({
      isActive: section.isActive,
      title: section.title || '',

      // Colors & Background
      backgroundColor: normalizeColor(section.data?.backgroundColor),
      textColor: normalizeColor(section.data?.textColor),
      backgroundType: section.data?.backgroundType || 'gradient',
      backgroundGradientFrom: normalizeColor(
        section.data?.backgroundGradientFrom || '#ffffff'
      ),
      backgroundGradientTo: normalizeColor(
        section.data?.backgroundGradientTo || '#e0f2fe'
      ),
      gradientDirection: section.data?.gradientDirection || 'to bottom',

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
            '✨ Your Favorite Turkish Brands',
          color: normalizeColor(section.data?.header?.eyebrow?.color),
          fontSize: Number(section.data?.header?.eyebrow?.fontSize) || 16,
          fontWeight: section.data?.header?.eyebrow?.fontWeight || '600',
          maxWidth: section.data?.header?.eyebrow?.maxWidth,
          alignment: section.data?.header?.eyebrow?.alignment || 'center',
          marginTop: section.data?.header?.eyebrow?.marginTop || 0,
          marginBottom: section.data?.header?.eyebrow?.marginBottom || 0,
        },
        title: {
          text: section.data?.header?.title?.text || 'Our Services Section',
          color: normalizeColor(section.data?.header?.title?.color),
          fontSize: Number(section.data?.header?.title?.fontSize) || 32,
          fontWeight: section.data?.header?.title?.fontWeight || '700',
          htmlElement: section.data?.header?.title?.htmlElement || 'h2',
          maxWidth: section.data?.header?.title?.maxWidth || 400,
          alignment: section.data?.header?.title?.alignment || 'center',
          marginTop: section.data?.header?.title?.marginTop || 0,
          marginBottom: section.data?.header?.title?.marginBottom || 0,
        },
        subtitle: {
          text:
            section.data?.header?.subtitle?.text ||
            'Start your custom apparel project today with premier printing company',
          color: normalizeColor(section.data?.header?.subtitle?.color),
          fontSize: Number(section.data?.header?.subtitle?.fontSize) || 18,
          fontWeight: section.data?.header?.subtitle?.fontWeight || '400',
          maxWidth: section.data?.header?.subtitle?.maxWidth,
          alignment: section.data?.header?.subtitle?.alignment || 'center',
          marginTop: section.data?.header?.subtitle?.marginTop || 0,
          marginBottom: section.data?.header?.subtitle?.marginBottom || 0,
        },
        alignment: section.data?.header?.alignment || 'center',
      },

      // Services Cards Styling
      cardsStyle: {
        title: {
          color: normalizeColor(
            section.data?.cardsStyle?.title?.color || '#002E61'
          ),
          fontSize: section.data?.cardsStyle?.title?.fontSize || 20,
          fontWeight: section.data?.cardsStyle?.title?.fontWeight || '600',
          textAlign: section.data?.cardsStyle?.title?.textAlign || 'left',
        },
        description: {
          color: normalizeColor(
            section.data?.cardsStyle?.description?.color || '#212121'
          ),
          fontSize: section.data?.cardsStyle?.description?.fontSize || 16,
          fontWeight:
            section.data?.cardsStyle?.description?.fontWeight || '400',
          textAlign: section.data?.cardsStyle?.description?.textAlign || 'left',
        },
        icon: {
          size: section.data?.cardsStyle?.icon?.size || 48,
          backgroundColor: normalizeColor(
            section.data?.cardsStyle?.icon?.backgroundColor || '#1c244b'
          ),
          hoverBackgroundColor: normalizeColor(
            section.data?.cardsStyle?.icon?.hoverBackgroundColor || '#ffffff'
          ),
          color: normalizeColor(
            section.data?.cardsStyle?.icon?.color || '#ffffff'
          ),
          hoverColor: normalizeColor(
            section.data?.cardsStyle?.icon?.hoverColor || '#003262'
          ),
          borderRadius: section.data?.cardsStyle?.icon?.borderRadius || 12,
        },
        card: {
          backgroundColor: normalizeColor(
            section.data?.cardsStyle?.card?.backgroundColor || '#ffffff'
          ),
          hoverBackgroundColor: normalizeColor(
            section.data?.cardsStyle?.card?.hoverBackgroundColor || '#1c244b'
          ),
          borderRadius: section.data?.cardsStyle?.card?.borderRadius || 12,
          padding: section.data?.cardsStyle?.card?.padding || 20,
          maxWidth: section.data?.cardsStyle?.card?.maxWidth || 416,
          shadow: section.data?.cardsStyle?.card?.shadow || 'custom-shadow-3',
          borderColor: normalizeColor(
            section.data?.cardsStyle?.card?.borderColor || '#f3f4f6'
          ),
        },
      },

      // Services Data
      services: section.data?.services?.map((service, index) => ({
        ...service,
        _id: service.id || `service-${index}`,
      })) || [
        {
          _id: 'service-1',
          title: 'Custom Apparel Printing',
          description: 'High-quality custom printing on various apparel items',
          icon: '👕',
        },
        {
          _id: 'service-2',
          title: 'Brand Design',
          description: 'Creative branding and design solutions',
          icon: '🎨',
        },
        // ... diğer default services
      ],

      // Layout Configuration
      layout: section.data?.layout || {
        imagePosition: 'center',
        imageSize: { width: 416, height: 435 },
        mobileLayout: 'split',
        desktopLayout: 'surround',
        gridGap: 24,
      },

      // Image Settings
      centerImage: section.data?.centerImage || {
        url: '/our-services.jpg',
        alt: 'Our Services',
        opacity: 0.8,
      },

      // Animation Settings
      cardsAnimationType:
        section.data?.cardsAnimationType || DEFAULT_ANIMATION.value,
      imageAnimationType: section.data?.imageAnimationType || 'fadeIn',
    }),
    [section]
  );

  useEffect(() => {
    setImageState(
      createImageState(section.data?.centerImage?.url || '/our-services.jpg')
    );
    setHasUnsavedChanges(false);
    setFormValues(initialValues);
    setIsPreviewMode(false);
  }, [section._id]);

  const handleFormChange = useCallback(
    (changedValues, allValues) => {
      setFormValues(allValues);

      const hasImageChanges = imageState.status !== IMAGE_STATUS.IDLE;
      const hasFormChanges =
        JSON.stringify(allValues) !== JSON.stringify(initialValues);
      setHasUnsavedChanges(hasFormChanges || hasImageChanges);
    },
    [initialValues, imageState]
  );

  const handleImageChange = useCallback((newImageState) => {
    setImageState(newImageState);
    setHasUnsavedChanges(true);
  }, []);

  const handleImageRemove = useCallback(() => {
    setImageState(createImageState(null, IMAGE_STATUS.REMOVE));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      return {
        header: values.header,
        backgroundColor: values.backgroundColor,
        textColor: values.textColor,
        fontFamily: values.fontFamily,
        fontSize: values.fontSize,
        backgroundType: values.backgroundType,
        backgroundGradientFrom: values.backgroundGradientFrom,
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
        cardsStyle: values.cardsStyle,
        services: values.services,
        layout: values.layout,
        centerImage: {
          ...values.centerImage,
          url:
            imageState.status === IMAGE_STATUS.REMOVE
              ? null
              : imageState.file
              ? 'UPLOAD_NEW'
              : values.centerImage.url,
        },
        cardsAnimationType: values.cardsAnimationType,
        imageAnimationType: values.imageAnimationType,
      };
    },
    [imageState]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      // Prepare data object
      const data = {
        header: values.header,
        backgroundColor: values.backgroundColor,
        textColor: values.textColor,
        fontFamily: values.fontFamily,
        fontSize: values.fontSize,
        backgroundType: values.backgroundType,
        backgroundGradientFrom: values.backgroundGradientFrom,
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
        cardsStyle: values.cardsStyle,
        services: values.services,
        layout: values.layout,
        centerImage: {
          ...values.centerImage,
          url:
            imageState.status === IMAGE_STATUS.REMOVE
              ? null
              : imageState.file
              ? 'UPLOAD_NEW'
              : values.centerImage.url,
        },
        cardsAnimationType: values.cardsAnimationType,
        imageAnimationType: values.imageAnimationType,
      };

      formData.append('data', JSON.stringify(data));

      // Add center image if uploaded
      if (
        imageState.file &&
        (imageState.status === IMAGE_STATUS.CREATE ||
          imageState.status === IMAGE_STATUS.UPDATE)
      ) {
        formData.append('centerImage', imageState.file);
      }

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Services section updated successfully!');
      setImageState(createImageState(imageState.url, IMAGE_STATUS.IDLE));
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
    setImageState(
      createImageState(initialValues.centerImage?.url || '/our-services.jpg')
    );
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
          <GeneralSettings form={form} />

          <Divider className="divider-style pt-4">Header Settings</Divider>
          <SectionTitleSettings form={form} />

          <Divider className="divider-style pt-4">
            Services Cards Settings
          </Divider>
          <ServicesCardsSettings form={form} />

          <Divider className="divider-style pt-4">
            Layout & Image Settings
          </Divider>
          <ServicesLayoutSettings
            form={form}
            imageState={imageState}
            onImageChange={handleImageChange}
            onImageRemove={handleImageRemove}
          />
        </Form>
      )}
    </div>
  );
};

export default ServicesSection;
