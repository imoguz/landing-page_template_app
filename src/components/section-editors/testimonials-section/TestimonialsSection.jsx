'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import TestimonialsSettings from './TestimonialsSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import SectionTitleSettings from '../common/SectionTitleSettings';

const TestimonialsSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [testimonialImageStates, setTestimonialImageStates] = useState({});

  const initialValues = useMemo(
    () => ({
      isActive: section.isActive,
      title: section.title || '',

      // Colors & Background
      backgroundColor: normalizeColor(section.data?.backgroundColor),
      textColor: normalizeColor(section.data?.textColor),
      backgroundType: section.data?.backgroundType || 'gradient',
      backgroundGradientFrom: normalizeColor(
        section.data?.backgroundGradientFrom || '#f2f3f3'
      ),
      backgroundGradientTo: normalizeColor(
        section.data?.backgroundGradientTo || '#eff6ff'
      ),
      gradientDirection: section.data?.gradientDirection || 'to bottom',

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
          text: section.data?.header?.eyebrow?.text || 'Customer Reviews',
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
            'Loved by businesses worldwide',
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
            'Hear what our customers are saying about their experience with our premium printing services.',
          color: normalizeColor(section.data?.header?.subtitle?.color),
          fontSize: Number(section.data?.header?.subtitle?.fontSize) || 18,
          fontWeight: section.data?.header?.subtitle?.fontWeight || '400',
          maxWidth: section.data?.header?.subtitle?.maxWidth || 650,
          alignment: section.data?.header?.subtitle?.alignment || 'center',
          marginTop: section.data?.header?.subtitle?.marginTop || 0,
          marginBottom: section.data?.header?.subtitle?.marginBottom || 0,
        },
        alignment: section.data?.header?.alignment || 'center',
      },

      // Quote Icon Settings
      quoteIcon: {
        showIcon: section.data?.quoteIcon?.showIcon ?? true,
        backgroundColor: normalizeColor(
          section.data?.quoteIcon?.backgroundColor || '#dbeafe'
        ),
        iconColor: normalizeColor(
          section.data?.quoteIcon?.iconColor || '#2563eb'
        ),
        size: Number(section.data?.quoteIcon?.size) || 64,
      },

      // CTA Button Settings
      ctaButton: {
        showButton: section.data?.ctaButton?.showButton ?? true,
        text: section.data?.ctaButton?.text || 'Get a Free Quote',
        targetSection: section.data?.ctaButton?.targetSection || 'contact',
        backgroundColorFrom: normalizeColor(
          section.data?.ctaButton?.backgroundColorFrom || '#003262'
        ),
        backgroundColorTo: normalizeColor(
          section.data?.ctaButton?.backgroundColorTo || '#004898'
        ),
        textColor: normalizeColor(
          section.data?.ctaButton?.textColor || '#ffffff'
        ),
        fontSize: Number(section.data?.ctaButton?.fontSize) || 16,
        fontWeight: section.data?.ctaButton?.fontWeight || '500',
        width: Number(section.data?.ctaButton?.width) || 224,
        height: Number(section.data?.ctaButton?.height) || 42,
        borderRadius: Number(section.data?.ctaButton?.borderRadius) || 999,
        showIcon: section.data?.ctaButton?.showIcon ?? true,
      },

      // Testimonials Data
      testimonials:
        section.data?.testimonials?.map((testimonial, index) => ({
          ...testimonial,
          image: testimonial.image || null,
          _id: testimonial.id || `testimonial-${index}`,
          rating: testimonial.rating || 5,
        })) || [],

      // Slider Configuration
      sliderConfig: section.data?.sliderConfig || {
        spaceBetween: 12,
        slidesPerView: 1,
        breakpoints: {
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        },
        autoplay: {
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        loop: true,
        showPagination: true,
      },

      // Card Styling
      cardStyle: {
        backgroundColor: normalizeColor(
          section.data?.cardStyle?.backgroundColor || '#ffffff'
        ),
        textColor: normalizeColor(
          section.data?.cardStyle?.textColor || '#374151'
        ),
        borderRadius: Number(section.data?.cardStyle?.borderRadius) || 16,
        paddingX: Number(section.data?.cardStyle?.paddingX) || 24,
        paddingY: Number(section.data?.cardStyle?.paddingY) || 20,
        shadow: section.data?.cardStyle?.shadow || 'custom-shadow-2',
        hoverEffect: section.data?.cardStyle?.hoverEffect ?? true,

        // Rating Stars
        rating: {
          activeColor: normalizeColor(
            section.data?.cardStyle?.rating?.activeColor || '#fbbf24'
          ),
          inactiveColor: normalizeColor(
            section.data?.cardStyle?.rating?.inactiveColor || '#d1d5db'
          ),
          size: Number(section.data?.cardStyle?.rating?.size) || 20,
        },

        // Quote Icon in Card
        quoteIcon: {
          color: normalizeColor(
            section.data?.cardStyle?.quoteIcon?.color || '#dbeafe'
          ),
          size: Number(section.data?.cardStyle?.quoteIcon?.size) || 24,
        },

        // Author Section
        author: {
          name: {
            color: normalizeColor(
              section.data?.cardStyle?.author?.name?.color || '#111827'
            ),
            fontSize:
              Number(section.data?.cardStyle?.author?.name?.fontSize) || 16,
            fontWeight:
              section.data?.cardStyle?.author?.name?.fontWeight || '600',
          },
          location: {
            color: normalizeColor(
              section.data?.cardStyle?.author?.location?.color || '#6b7280'
            ),
            fontSize:
              Number(section.data?.cardStyle?.author?.location?.fontSize) || 14,
            fontWeight:
              section.data?.cardStyle?.author?.location?.fontWeight || '400',
          },
          image: {
            size: Number(section.data?.cardStyle?.author?.image?.size) || 48,
            borderRadius:
              Number(section.data?.cardStyle?.author?.image?.borderRadius) ||
              999,
          },
        },

        // Comment Text
        comment: {
          color: normalizeColor(
            section.data?.cardStyle?.comment?.color || '#374151'
          ),
          fontSize: Number(section.data?.cardStyle?.comment?.fontSize) || 14,
          fontWeight: section.data?.cardStyle?.comment?.fontWeight || '400',
          lineHeight:
            Number(section.data?.cardStyle?.comment?.lineHeight) || 1.5,
          maxLines: Number(section.data?.cardStyle?.comment?.maxLines) || 3,
        },
      },
    }),
    [section]
  );

  useEffect(() => {
    const initialImageStates = {};
    section.data?.testimonials?.forEach((testimonial, index) => {
      const testimonialId = testimonial.id || `testimonial-${index}`;
      initialImageStates[testimonialId] = createImageState(
        testimonial.image?.url || testimonial.image
      );
    });

    setTestimonialImageStates(initialImageStates);
    setHasUnsavedChanges(false);
    setFormValues(initialValues);
    setIsPreviewMode(false);
  }, [section._id]);

  const handleFormChange = useCallback(
    (changedValues, allValues) => {
      setFormValues(allValues);

      const hasImageChanges = Object.values(testimonialImageStates).some(
        (state) => state.status !== IMAGE_STATUS.IDLE
      );

      const hasFormChanges =
        JSON.stringify(allValues) !== JSON.stringify(initialValues);
      setHasUnsavedChanges(hasFormChanges || hasImageChanges);
    },
    [initialValues, testimonialImageStates]
  );

  const handleTestimonialImageChange = useCallback(
    (testimonialId, imageState) => {
      setTestimonialImageStates((prev) => ({
        ...prev,
        [testimonialId]: imageState,
      }));
      setHasUnsavedChanges(true);
    },
    []
  );

  const handleTestimonialImageRemove = useCallback((testimonialId) => {
    setTestimonialImageStates((prev) => ({
      ...prev,
      [testimonialId]: createImageState(null, IMAGE_STATUS.REMOVE),
    }));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      const testimonialsData = values.testimonials.map((testimonial, index) => {
        const testimonialId = testimonial._id || testimonial.id;
        const imageState = testimonialImageStates[testimonialId];

        return {
          id: testimonialId,
          name: testimonial.name,
          location: testimonial.location,
          comment: testimonial.comment,
          rating: testimonial.rating,
          image:
            imageState?.status === IMAGE_STATUS.REMOVE
              ? null
              : imageState?.file
              ? 'UPLOAD_NEW'
              : testimonial.image,
        };
      });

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
        quoteIcon: values.quoteIcon,
        ctaButton: values.ctaButton,
        sliderConfig: values.sliderConfig,
        cardStyle: values.cardStyle,
        testimonials: testimonialsData,
      };
    },
    [testimonialImageStates]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      // Prepare testimonials data
      const testimonialsData = values.testimonials.map((testimonial, index) => {
        const testimonialId = testimonial._id || testimonial.id;
        const imageState = testimonialImageStates[testimonialId];

        let imageValue = testimonial.image;

        if (imageState?.status === IMAGE_STATUS.REMOVE) {
          imageValue = null;
        } else if (imageState?.file) {
          imageValue = 'UPLOAD_NEW';
        }

        return {
          id: testimonialId,
          name: testimonial.name,
          location: testimonial.location,
          comment: testimonial.comment,
          rating: testimonial.rating,
          image: imageValue,
        };
      });

      // Add all fields to data object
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
        quoteIcon: values.quoteIcon,
        ctaButton: values.ctaButton,
        sliderConfig: values.sliderConfig,
        cardStyle: values.cardStyle,
        testimonials: testimonialsData,
      };

      formData.append('data', JSON.stringify(data));

      // Add image files to FormData
      values.testimonials.forEach((testimonial, index) => {
        const testimonialId = testimonial._id || testimonial.id;
        const imageState = testimonialImageStates[testimonialId];

        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`testimonials_${index}`, imageState.file);
        }
      });

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Section updated successfully!');
      const resetImageStates = {};
      Object.keys(testimonialImageStates).forEach((testimonialId) => {
        resetImageStates[testimonialId] = createImageState(
          testimonialImageStates[testimonialId].url,
          IMAGE_STATUS.IDLE
        );
      });
      setTestimonialImageStates(resetImageStates);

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
    initialValues.testimonials.forEach((testimonial) => {
      const testimonialId = testimonial._id || testimonial.id;
      resetImageStates[testimonialId] = createImageState(
        testimonial.image?.url || testimonial.image
      );
    });
    setTestimonialImageStates(resetImageStates);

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

          <Divider className="divider-style pt-4">
            Testimonials Settings
          </Divider>
          <TestimonialsSettings
            form={form}
            testimonialImageStates={testimonialImageStates}
            onTestimonialImageChange={handleTestimonialImageChange}
            onTestimonialImageRemove={handleTestimonialImageRemove}
          />
        </Form>
      )}
    </div>
  );
};

export default TestimonialsSection;
