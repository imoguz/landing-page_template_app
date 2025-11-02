'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import ContactFormSettings from './ContactFormSettings';
import ContactCardsSettings from './ContactCardsSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import SectionTitleSettings from '../common/SectionTitleSettings';

const ContactFormSection = ({ section, projectId }) => {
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
          text: section.data?.header?.eyebrow?.text || 'Get In Touch',
          color: normalizeColor(section.data?.header?.eyebrow?.color),
          fontSize: Number(section.data?.header?.eyebrow?.fontSize) || 16,
          fontWeight: section.data?.header?.eyebrow?.fontWeight || '600',
          maxWidth: section.data?.header?.eyebrow?.maxWidth,
          alignment: section.data?.header?.eyebrow?.alignment || 'center',
          marginTop: section.data?.header?.eyebrow?.marginTop || 0,
          marginBottom: section.data?.header?.eyebrow?.marginBottom || 0,
        },
        title: {
          text:
            section.data?.header?.title?.text ||
            'CONTACT & GET A CUSTOM FREE QUOTE',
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

      // Images
      images: {
        leftImage1: section.data?.images?.leftImage1 || '/custom-tshirt.jpg',
        leftImage2: section.data?.images?.leftImage2 || '/your-design-here.png',
        showImages: section.data?.images?.showImages ?? true,
      },

      // Info Cards
      infoCards: section.data?.infoCards || [
        {
          id: 'card-1',
          title: 'Expert Team',
          description: 'Professional guidance for your custom printing needs',
          icon: '👥',
          iconColor: '#ef7b3f',
          backgroundColor: '#ffffff',
          textColor: '#002E61',
          hoverBackgroundColor: '#003262',
          hoverTextColor: '#ffffff',
        },
        {
          id: 'card-2',
          title: 'Quality Guarantee',
          description: 'Premium quality printing and materials',
          icon: '⭐',
          iconColor: '#ef7b3f',
          backgroundColor: '#ffffff',
          textColor: '#002E61',
          hoverBackgroundColor: '#003262',
          hoverTextColor: '#ffffff',
        },
        {
          id: 'card-3',
          title: 'Fast Turnaround',
          description: 'Quick and efficient service delivery',
          icon: '⚡',
          iconColor: '#ef7b3f',
          backgroundColor: '#ffffff',
          textColor: '#002E61',
          hoverBackgroundColor: '#003262',
          hoverTextColor: '#ffffff',
        },
      ],

      // Buttons
      buttons: {
        quoteButton: {
          text: section.data?.buttons?.quoteButton?.text || 'Get a Free Quote',
          backgroundColor:
            normalizeColor(
              section.data?.buttons?.quoteButton?.backgroundColor
            ) || '#003262',
          gradientTo:
            normalizeColor(section.data?.buttons?.quoteButton?.gradientTo) ||
            '#004898',
          textColor:
            normalizeColor(section.data?.buttons?.quoteButton?.textColor) ||
            '#ffffff',
          show: section.data?.buttons?.quoteButton?.show ?? true,
        },
        callButton: {
          text: section.data?.buttons?.callButton?.text || 'Call Us Now',
          backgroundColor:
            normalizeColor(
              section.data?.buttons?.callButton?.backgroundColor
            ) || '#00a321',
          gradientTo:
            normalizeColor(section.data?.buttons?.callButton?.gradientTo) ||
            '#00c853',
          textColor:
            normalizeColor(section.data?.buttons?.callButton?.textColor) ||
            '#ffffff',
          phoneNumber:
            section.data?.buttons?.callButton?.phoneNumber || '+16788456864',
          show: section.data?.buttons?.callButton?.show ?? true,
        },
      },

      // Form Settings
      form: {
        title: section.data?.form?.title || 'REQUEST A FREE QUOTE',
        titleBackground:
          normalizeColor(section.data?.form?.titleBackground) || '#ef7b3f',
        titleGradientTo:
          normalizeColor(section.data?.form?.titleGradientTo) || '#ff9b66',
        formBackground:
          normalizeColor(section.data?.form?.formBackground) || '#0b629e',
        formGradientTo:
          normalizeColor(section.data?.form?.formGradientTo) || '#094a7a',
        submitButton: {
          text: section.data?.form?.submitButton?.text || 'SUBMIT',
          backgroundColor:
            normalizeColor(section.data?.form?.submitButton?.backgroundColor) ||
            '#ef7b3f',
          gradientTo:
            normalizeColor(section.data?.form?.submitButton?.gradientTo) ||
            '#ff9b66',
          textColor:
            normalizeColor(section.data?.form?.submitButton?.textColor) ||
            '#ffffff',
        },
        services: section.data?.form?.services || [
          'DTF Printing',
          'Wholesale DTF Transfer',
          'Screen Printing',
          'Embroidery',
          'Laser Engraving',
        ],
        products: section.data?.form?.products || [
          'Custom T-Shirts, Hoodies, Sweatshirts',
          'Embroidered Hats',
          'Custom Golf Towels',
          'Custom Blankets',
          'Laser Engraved Drinkwares',
        ],
        webhookUrl:
          section.data?.form?.webhookUrl ||
          'https://hook.us1.make.com/uhdsj55688hqmdb6arao8uk2u2yg06la',
        thankYouUrl: section.data?.form?.thankYouUrl || 'https://thank-you',
      },

      // Content
      content: {
        whyChooseTitle:
          section.data?.content?.whyChooseTitle || 'Why Choose Us?',
        whyChooseDescription:
          section.data?.content?.whyChooseDescription ||
          "Whether you're a small business, event organizer, reseller, or just looking for one-time custom prints, our expert team is here to help. Submit the Request a Free Quote form or call us today.",
        footerText:
          section.data?.content?.footerText ||
          'A member of our team will contact you as soon as possible during business hours.',
      },

      // Layout
      layout: {
        showInfoSection: section.data?.layout?.showInfoSection ?? true,
        showImages: section.data?.layout?.showImages ?? true,
        showButtons: section.data?.layout?.showButtons ?? true,
      },
    }),
    [section]
  );

  useEffect(() => {
    const initialImageStates = {};

    // Initialize image states for left images
    if (section.data?.images?.leftImage1) {
      initialImageStates.leftImage1 = createImageState(
        section.data.images.leftImage1
      );
    }
    if (section.data?.images?.leftImage2) {
      initialImageStates.leftImage2 = createImageState(
        section.data.images.leftImage2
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

  const handleImageChange = useCallback((imageKey, imageState) => {
    setImageStates((prev) => ({
      ...prev,
      [imageKey]: imageState,
    }));
    setHasUnsavedChanges(true);
  }, []);

  const handleImageRemove = useCallback((imageKey) => {
    setImageStates((prev) => ({
      ...prev,
      [imageKey]: createImageState(null, IMAGE_STATUS.REMOVE),
    }));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      const imagesData = {};

      // Handle image states for preview
      Object.keys(imageStates).forEach((key) => {
        const imageState = imageStates[key];
        imagesData[key] =
          imageState?.status === IMAGE_STATUS.REMOVE
            ? null
            : imageState?.file
            ? 'UPLOAD_NEW'
            : values.images?.[key];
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
        images: {
          ...values.images,
          ...imagesData,
        },
        infoCards: values.infoCards,
        buttons: values.buttons,
        form: values.form,
        content: values.content,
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

      // Prepare images data
      const imagesData = { ...values.images };
      Object.keys(imageStates).forEach((key) => {
        const imageState = imageStates[key];
        if (imageState?.status === IMAGE_STATUS.REMOVE) {
          imagesData[key] = null;
        } else if (imageState?.file) {
          imagesData[key] = 'UPLOAD_NEW';
        }
      });

      // Add all fields to data object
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
        images: imagesData,
        infoCards: values.infoCards,
        buttons: values.buttons,
        form: values.form,
        content: values.content,
        layout: values.layout,
      };

      formData.append('data', JSON.stringify(data));

      // Add image files to FormData
      Object.keys(imageStates).forEach((key) => {
        const imageState = imageStates[key];
        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`image_${key}`, imageState.file);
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
      Object.keys(imageStates).forEach((key) => {
        resetImageStates[key] = createImageState(
          imageStates[key].url,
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
    if (initialValues.images?.leftImage1) {
      resetImageStates.leftImage1 = createImageState(
        initialValues.images.leftImage1
      );
    }
    if (initialValues.images?.leftImage2) {
      resetImageStates.leftImage2 = createImageState(
        initialValues.images.leftImage2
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

          <Divider className="divider-style pt-4">Content Settings</Divider>
          <ContactFormSettings
            form={form}
            imageStates={imageStates}
            onImageChange={handleImageChange}
            onImageRemove={handleImageRemove}
          />

          <Divider className="divider-style pt-4">Info Cards Settings</Divider>
          <ContactCardsSettings form={form} />
        </Form>
      )}
    </div>
  );
};

export default ContactFormSection;
