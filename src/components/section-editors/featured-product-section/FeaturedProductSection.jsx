// FeaturedProductSection.jsx
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import ProductContentSettings from './ProductContentSettings';
import ImageLayoutSettings from './ImageLayoutSettings';
import FeaturesSettings from './FeaturesSettings';
import ButtonsSettings from './ButtonsSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import SectionTitleSettings from '../common/SectionTitleSettings';

const FeaturedProductSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [imageStates, setImageStates] = useState({});

  const initialValues = useMemo(
    () => ({
      isActive: section.isActive,
      title: section.title || '',

      // Colors & Background
      backgroundColor: normalizeColor(section.data?.backgroundColor),
      textColor: normalizeColor(section.data?.textColor),
      backgroundType: section.data?.backgroundType || 'solid',
      backgroundGradientTo: normalizeColor(section.data?.backgroundGradientTo),
      gradientDirection: section.data?.gradientDirection || 'to right',
      backgroundGradientFrom: normalizeColor(
        section.data?.backgroundGradientFrom
      ),

      // Typography
      fontFamily: section.data?.fontFamily || DEFAULT_FONT.value,
      fontSize: Number(section.data?.fontSize) || DEFAULT_FONTSIZE,

      // Layout & Spacing
      maxWidth: section.data?.maxWidth
        ? Number(section.data.maxWidth)
        : undefined,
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
          text: section.data?.header?.eyebrow?.text || '',
          color: normalizeColor(section.data?.header?.eyebrow?.color),
          fontSize: Number(section.data?.header?.eyebrow?.fontSize) || 16,
          fontWeight: section.data?.header?.eyebrow?.fontWeight || '600',
          maxWidth: section.data?.header?.eyebrow?.maxWidth,
          alignment: section.data?.header?.eyebrow?.alignment || 'center',
          marginTop: section.data?.header?.eyebrow?.marginTop || 0,
          marginBottom: section.data?.header?.eyebrow?.marginBottom || 0,
        },
        title: {
          text: section.data?.header?.title?.text || '',
          color: normalizeColor(section.data?.header?.title?.color),
          fontSize: Number(section.data?.header?.title?.fontSize) || 32,
          fontWeight: section.data?.header?.title?.fontWeight || '700',
          htmlElement: section.data?.header?.title?.htmlElement || 'h2',
          maxWidth: section.data?.header?.title?.maxWidth,
          alignment: section.data?.header?.title?.alignment || 'center',
          marginTop: section.data?.header?.title?.marginTop || 0,
          marginBottom: section.data?.header?.title?.marginBottom || 0,
        },
        subtitle: {
          text: section.data?.header?.subtitle?.text || '',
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

      // Product Content
      productContent: {
        eyebrow: {
          text: section.data?.productContent?.eyebrow?.text || '',
          color: normalizeColor(section.data?.productContent?.eyebrow?.color),
          fontSize:
            Number(section.data?.productContent?.eyebrow?.fontSize) || 16,
          fontWeight:
            section.data?.productContent?.eyebrow?.fontWeight || '600',
        },
        title: {
          text: section.data?.productContent?.title?.text || '',
          color: normalizeColor(section.data?.productContent?.title?.color),
          fontSize: Number(section.data?.productContent?.title?.fontSize) || 28,
          fontWeight: section.data?.productContent?.title?.fontWeight || '600',
        },
        description: section.data?.productContent?.description || '',
        highlightText: section.data?.productContent?.highlightText || '',
        calloutText: section.data?.productContent?.calloutText || '',
      },

      // Image Layout
      imageLayout: {
        mainImage: section.data?.imageLayout?.mainImage || null,
        topLeftImage: section.data?.imageLayout?.topLeftImage || null,
        bottomRightImage: section.data?.imageLayout?.bottomRightImage || null,
        mainImageSize: section.data?.imageLayout?.mainImageSize || 'medium',
        floatingImages: section.data?.imageLayout?.floatingImages ?? true,
        imageBorderRadius: section.data?.imageLayout?.imageBorderRadius || 16,
        imageBorderColor:
          normalizeColor(section.data?.imageLayout?.imageBorderColor) ||
          '#ffffff',
        imageShadow: section.data?.imageLayout?.imageShadow || 'xl',
      },

      // Features List
      features:
        section.data?.features?.map((feature, index) => ({
          ...feature,
          _id: feature.id || `feature-${index}`,
        })) || [],

      // Buttons
      buttons: {
        primaryButton: {
          text:
            section.data?.buttons?.primaryButton?.text || 'Get a Free Quote',
          url: section.data?.buttons?.primaryButton?.url || '#contact',
          backgroundColor:
            normalizeColor(
              section.data?.buttons?.primaryButton?.backgroundColor
            ) || '#003262',
          backgroundGradientTo:
            normalizeColor(
              section.data?.buttons?.primaryButton?.backgroundGradientTo
            ) || '#004898',
          textColor:
            normalizeColor(section.data?.buttons?.primaryButton?.textColor) ||
            '#ffffff',
          showIcon: section.data?.buttons?.primaryButton?.showIcon ?? true,
        },
        secondaryButton: {
          text: section.data?.buttons?.secondaryButton?.text || 'Call Us Now',
          url:
            section.data?.buttons?.secondaryButton?.url || 'tel:+16788456864',
          backgroundColor:
            normalizeColor(
              section.data?.buttons?.secondaryButton?.backgroundColor
            ) || '#00a321',
          backgroundGradientTo:
            normalizeColor(
              section.data?.buttons?.secondaryButton?.backgroundGradientTo
            ) || '#00c853',
          textColor:
            normalizeColor(section.data?.buttons?.secondaryButton?.textColor) ||
            '#ffffff',
          showIcon: section.data?.buttons?.secondaryButton?.showIcon ?? true,
        },
      },

      // Layout Configuration
      layout: section.data?.layout || {
        imagePosition: 'left',
        contentAlignment: 'left',
        featuresLayout: 'list',
      },
    }),
    [section]
  );

  useEffect(() => {
    const initialImageStates = {};

    // Main image
    if (section.data?.imageLayout?.mainImage) {
      initialImageStates.mainImage = createImageState(
        section.data.imageLayout.mainImage
      );
    }

    // Top left image
    if (section.data?.imageLayout?.topLeftImage) {
      initialImageStates.topLeftImage = createImageState(
        section.data.imageLayout.topLeftImage
      );
    }

    // Bottom right image
    if (section.data?.imageLayout?.bottomRightImage) {
      initialImageStates.bottomRightImage = createImageState(
        section.data.imageLayout.bottomRightImage
      );
    }

    setImageStates(initialImageStates);
    setHasUnsavedChanges(false);
    setFormValues(initialValues);
    setIsPreviewMode(false);
  }, [section._id]);

  const handleFormChange = useCallback(
    (changedValues, allValues) => {
      setFormValues(allValues);

      const hasImageChanges = Object.values(imageStates).some(
        (state) => state.status !== IMAGE_STATUS.IDLE
      );

      const hasFormChanges =
        JSON.stringify(allValues) !== JSON.stringify(initialValues);
      setHasUnsavedChanges(hasFormChanges || hasImageChanges);
    },
    [initialValues, imageStates]
  );

  const handleImageChange = useCallback((imageType, imageState) => {
    setImageStates((prev) => ({
      ...prev,
      [imageType]: imageState,
    }));
    setHasUnsavedChanges(true);
  }, []);

  const handleImageRemove = useCallback((imageType) => {
    setImageStates((prev) => ({
      ...prev,
      [imageType]: createImageState(null, IMAGE_STATUS.REMOVE),
    }));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      const getImageForPreview = (imageType) => {
        const imageState = imageStates[imageType];
        return imageState?.status === IMAGE_STATUS.REMOVE
          ? null
          : imageState?.file
          ? 'UPLOAD_NEW'
          : values.imageLayout?.[imageType];
      };

      return {
        header: {
          eyebrow: {
            text: values.header?.eyebrow?.text,
            color: values.header?.eyebrow?.color,
            fontSize: values.header?.eyebrow?.fontSize,
            fontWeight: values.header?.eyebrow?.fontWeight,
            maxWidth: values.header?.eyebrow?.maxWidth,
            alignment: values.header?.eyebrow?.alignment,
            marginTop: values.header?.eyebrow?.marginTop,
            marginBottom: values.header?.eyebrow?.marginBottom,
          },
          title: {
            text: values.header?.title?.text,
            color: values.header?.title?.color,
            fontSize: values.header?.title?.fontSize,
            fontWeight: values.header?.title?.fontWeight,
            htmlElement: values.header?.title?.htmlElement,
            maxWidth: values.header?.title?.maxWidth,
            alignment: values.header?.title?.alignment,
            marginTop: values.header?.title?.marginTop,
            marginBottom: values.header?.title?.marginBottom,
          },
          subtitle: {
            text: values.header?.subtitle?.text,
            color: values.header?.subtitle?.color,
            fontSize: values.header?.subtitle?.fontSize,
            fontWeight: values.header?.subtitle?.fontWeight,
            maxWidth: values.header?.subtitle?.maxWidth,
            alignment: values.header?.subtitle?.alignment,
            marginTop: values.header?.subtitle?.marginTop,
            marginBottom: values.header?.subtitle?.marginBottom,
          },
          alignment: values.header?.alignment,
        },
        backgroundColor: values.backgroundColor,
        backgroundGradientFrom: values.backgroundGradientFrom,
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
        productContent: {
          eyebrow: {
            text: values.productContent?.eyebrow?.text,
            color: values.productContent?.eyebrow?.color,
            fontSize: values.productContent?.eyebrow?.fontSize,
            fontWeight: values.productContent?.eyebrow?.fontWeight,
          },
          title: {
            text: values.productContent?.title?.text,
            color: values.productContent?.title?.color,
            fontSize: values.productContent?.title?.fontSize,
            fontWeight: values.productContent?.title?.fontWeight,
          },
          description: values.productContent?.description,
          highlightText: values.productContent?.highlightText,
          calloutText: values.productContent?.calloutText,
        },
        imageLayout: {
          mainImage: getImageForPreview('mainImage'),
          topLeftImage: getImageForPreview('topLeftImage'),
          bottomRightImage: getImageForPreview('bottomRightImage'),
          mainImageSize: values.imageLayout?.mainImageSize,
          floatingImages: values.imageLayout?.floatingImages,
          imageBorderRadius: values.imageLayout?.imageBorderRadius,
          imageBorderColor: values.imageLayout?.imageBorderColor,
          imageShadow: values.imageLayout?.imageShadow,
        },
        features: values.features,
        buttons: values.buttons,
        layout: values.layout,
      };
    },
    [imageStates]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      // Prepare image data
      const imageLayoutData = {
        mainImage: values.imageLayout?.mainImage,
        topLeftImage: values.imageLayout?.topLeftImage,
        bottomRightImage: values.imageLayout?.bottomRightImage,
        mainImageSize: values.imageLayout?.mainImageSize,
        floatingImages: values.imageLayout?.floatingImages,
        imageBorderRadius: values.imageLayout?.imageBorderRadius,
        imageBorderColor: values.imageLayout?.imageBorderColor,
        imageShadow: values.imageLayout?.imageShadow,
      };

      // Update images based on image states
      Object.keys(imageStates).forEach((imageType) => {
        const imageState = imageStates[imageType];
        if (imageState?.status === IMAGE_STATUS.REMOVE) {
          imageLayoutData[imageType] = null;
        } else if (imageState?.file) {
          imageLayoutData[imageType] = 'UPLOAD_NEW';
        }
      });

      // Add all fields to data object
      const data = {
        header: values.header,
        backgroundColor: values.backgroundColor,
        backgroundGradientFrom: values.backgroundGradientFrom,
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
        productContent: values.productContent,
        imageLayout: imageLayoutData,
        features: values.features,
        buttons: values.buttons,
        layout: values.layout,
      };

      formData.append('data', JSON.stringify(data));

      // Add image files to FormData
      Object.keys(imageStates).forEach((imageType) => {
        const imageState = imageStates[imageType];
        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`image_${imageType}`, imageState.file);
        }
      });

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Section updated successfully!');

      // Reset image states
      const resetImageStates = {};
      Object.keys(imageStates).forEach((imageType) => {
        resetImageStates[imageType] = createImageState(
          imageStates[imageType].url,
          IMAGE_STATUS.IDLE
        );
      });
      setImageStates(resetImageStates);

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
    const resetImageStates = {};
    if (initialValues.imageLayout?.mainImage) {
      resetImageStates.mainImage = createImageState(
        initialValues.imageLayout.mainImage
      );
    }
    if (initialValues.imageLayout?.topLeftImage) {
      resetImageStates.topLeftImage = createImageState(
        initialValues.imageLayout.topLeftImage
      );
    }
    if (initialValues.imageLayout?.bottomRightImage) {
      resetImageStates.bottomRightImage = createImageState(
        initialValues.imageLayout.bottomRightImage
      );
    }
    setImageStates(resetImageStates);

    setHasUnsavedChanges(false);
    notify.info(
      'Changes Discarded',
      'Your unsaved changes have been discarded.'
    );
  }, [form, initialValues]);

  // Preview mode
  const handlePreview = useCallback(() => {
    const currentValues = form.getFieldsValue();
    const previewSectionData = preparePreviewData(currentValues);

    setPreviewData(previewSectionData);
    setIsPreviewMode(true);
  }, [form, preparePreviewData]);

  // Edit mode
  const handleEdit = useCallback(() => {
    setIsPreviewMode(false);
    setPreviewData(null);
  }, []);

  // Section object for preview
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
        // Preview Mode
        <SectionRenderer
          section={previewSection}
          isPreview={true}
          projectId={projectId}
        />
      ) : (
        // Edit Mode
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

          <Divider className="divider-style pt-4">Product Content</Divider>
          <ProductContentSettings form={form} />

          <Divider className="divider-style pt-4">Image Layout</Divider>
          <ImageLayoutSettings
            form={form}
            imageStates={imageStates}
            onImageChange={handleImageChange}
            onImageRemove={handleImageRemove}
          />

          <Divider className="divider-style pt-4">Features</Divider>
          <FeaturesSettings form={form} />

          <Divider className="divider-style pt-4">Buttons</Divider>
          <ButtonsSettings form={form} />
        </Form>
      )}
    </div>
  );
};

export default FeaturedProductSection;
