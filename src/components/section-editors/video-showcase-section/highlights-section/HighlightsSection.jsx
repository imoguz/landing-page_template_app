'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import SectionTitleSettings from '../common/SectionTitleSettings';
import HighlightsContentSettings from './HighlightsContentSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';

const HighlightsSection = ({ section, projectId }) => {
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

      // Highlight Box
      highlightBox: {
        showHighlight: section.data?.highlightBox?.showHighlight ?? true,
        content: section.data?.highlightBox?.content || '',
        backgroundColor: normalizeColor(
          section.data?.highlightBox?.backgroundColor
        ),
        textColor: normalizeColor(section.data?.highlightBox?.textColor),
        borderRadius: Number(section.data?.highlightBox?.borderRadius) || 12,
        paddingX: Number(section.data?.highlightBox?.paddingX) || 24,
        paddingY: Number(section.data?.highlightBox?.paddingY) || 16,
        maxWidth: section.data?.highlightBox?.maxWidth,
        alignment: section.data?.highlightBox?.alignment || 'center',
      },

      // Accordion Settings
      accordion: {
        items: section.data?.accordion?.items || [
          {
            key: '1',
            label: 'Why Choose Us?',
            content: 'Detailed explanation of benefits...',
          },
        ],
        panelStyle: {
          backgroundColor:
            normalizeColor(
              section.data?.accordion?.panelStyle?.backgroundColor
            ) || '#f8f8f8e4',
          borderColor:
            normalizeColor(section.data?.accordion?.panelStyle?.borderColor) ||
            '#e5e7eb',
          borderRadius:
            Number(section.data?.accordion?.panelStyle?.borderRadius) || 4,
        },
        activeColor:
          normalizeColor(section.data?.accordion?.activeColor) || '#ff4d4f',
        inactiveColor:
          normalizeColor(section.data?.accordion?.inactiveColor) || '#023168',
        textSize: Number(section.data?.accordion?.textSize) || 16,
      },

      // Image Grid Settings
      imageGrid: {
        images:
          section.data?.imageGrid?.images ||
          Array(6)
            .fill()
            .map((_, i) => ({
              id: `img-${i + 1}`,
              src: `/unique-selling-points-${i + 1}.png`,
              alt: `Unique selling point ${i + 1}`,
            })),
        columns: section.data?.imageGrid?.columns || 2,
        gap: Number(section.data?.imageGrid?.gap) || 16,
        aspectRatio: section.data?.imageGrid?.aspectRatio || '3/4',
        enablePreview: section.data?.imageGrid?.enablePreview ?? true,
      },

      // Layout
      layout: section.data?.layout || 'accordion-right', // 'accordion-right', 'accordion-left', 'accordion-only'
    }),
    [section]
  );

  useEffect(() => {
    const initialImageStates = {};
    initialValues.imageGrid.images.forEach((img) => {
      initialImageStates[img.id] = createImageState(img.src);
    });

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

  const handleImageChange = useCallback((imageId, imageState) => {
    setImageStates((prev) => ({
      ...prev,
      [imageId]: imageState,
    }));
    setHasUnsavedChanges(true);
  }, []);

  const handleImageRemove = useCallback((imageId) => {
    setImageStates((prev) => ({
      ...prev,
      [imageId]: createImageState(null, IMAGE_STATUS.REMOVE),
    }));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      const imagesData = values.imageGrid.images.map((img) => {
        const imageState = imageStates[img.id];
        return {
          ...img,
          src:
            imageState?.status === IMAGE_STATUS.REMOVE
              ? null
              : imageState?.file
              ? 'UPLOAD_NEW'
              : img.src,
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
        highlightBox: values.highlightBox,
        accordion: values.accordion,
        imageGrid: {
          ...values.imageGrid,
          images: imagesData,
        },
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
      const imagesData = values.imageGrid.images.map((img) => {
        const imageState = imageStates[img.id];
        let srcValue = img.src;

        if (imageState?.status === IMAGE_STATUS.REMOVE) {
          srcValue = null;
        } else if (imageState?.file) {
          srcValue = 'UPLOAD_NEW';
        }

        return {
          ...img,
          src: srcValue,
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
        highlightBox: values.highlightBox,
        accordion: values.accordion,
        imageGrid: {
          ...values.imageGrid,
          images: imagesData,
        },
        layout: values.layout,
      };

      formData.append('data', JSON.stringify(data));

      // Add image files to FormData
      values.imageGrid.images.forEach((img, index) => {
        const imageState = imageStates[img.id];
        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`image_${index}`, imageState.file);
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
      Object.keys(imageStates).forEach((imageId) => {
        resetImageStates[imageId] = createImageState(
          imageStates[imageId].url,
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
    initialValues.imageGrid.images.forEach((img) => {
      resetImageStates[img.id] = createImageState(img.src);
    });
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

          <Divider className="divider-style pt-4">
            Highlights Content Settings
          </Divider>
          <HighlightsContentSettings
            form={form}
            imageStates={imageStates}
            onImageChange={handleImageChange}
            onImageRemove={handleImageRemove}
          />
        </Form>
      )}
    </div>
  );
};

export default HighlightsSection;
