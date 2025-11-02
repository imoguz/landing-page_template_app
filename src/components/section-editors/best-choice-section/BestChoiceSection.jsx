'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button, Switch, Input } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import SectionTitleSettings from '../common/SectionTitleSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import HighlightBoxSettings from '../common/HighlightBoxSettings';
import FeaturesSettings from './FeaturesSettings';
import ImageGridSettings from './ImageGridSettings';

const BestChoiceSection = ({ section, projectId }) => {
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
        mainText: {
          text: section.data?.highlightBox?.mainText?.text || '',
          color: normalizeColor(section.data?.highlightBox?.mainText?.color),
          fontSize:
            Number(section.data?.highlightBox?.mainText?.fontSize) || 16,
          fontWeight: section.data?.highlightBox?.mainText?.fontWeight || '500',
          backgroundColor: normalizeColor(
            section.data?.highlightBox?.mainText?.backgroundColor
          ),
          borderRadius:
            Number(section.data?.highlightBox?.mainText?.borderRadius) || 0,
          maxWidth: section.data?.highlightBox?.mainText?.maxWidth,
          alignment:
            section.data?.highlightBox?.mainText?.alignment || 'center',
          paddingX:
            Number(section.data?.highlightBox?.mainText?.paddingX) || 16,
          paddingY:
            Number(section.data?.highlightBox?.mainText?.paddingY) || 12,
          marginTop:
            Number(section.data?.highlightBox?.mainText?.marginTop) || 0,
          marginBottom:
            Number(section.data?.highlightBox?.mainText?.marginBottom) || 0,
        },
        calloutText: {
          text: section.data?.highlightBox?.calloutText?.text || '',
          color: normalizeColor(section.data?.highlightBox?.calloutText?.color),
          fontSize:
            Number(section.data?.highlightBox?.calloutText?.fontSize) || 16,
          fontWeight:
            section.data?.highlightBox?.calloutText?.fontWeight || '600',
          backgroundColor: normalizeColor(
            section.data?.highlightBox?.calloutText?.backgroundColor
          ),
          borderRadius:
            Number(section.data?.highlightBox?.calloutText?.borderRadius) || 0,
          maxWidth: section.data?.highlightBox?.calloutText?.maxWidth,
          alignment:
            section.data?.highlightBox?.calloutText?.alignment || 'center',
          paddingX:
            Number(section.data?.highlightBox?.calloutText?.paddingX) || 16,
          paddingY:
            Number(section.data?.highlightBox?.calloutText?.paddingY) || 12,
          marginTop:
            Number(section.data?.highlightBox?.calloutText?.marginTop) || 0,
          marginBottom:
            Number(section.data?.highlightBox?.calloutText?.marginBottom) || 0,
        },
      },

      // Features
      features: {
        left: {
          title: section.data?.features?.left?.title || 'Academic Excellence',
          titleColor: normalizeColor(
            section.data?.features?.left?.titleColor || '#1f2937'
          ),
          titleFontSize:
            Number(section.data?.features?.left?.titleFontSize) || 20,
          titleFontWeight:
            section.data?.features?.left?.titleFontWeight || '700',
          items: section.data?.features?.left?.items || [
            'Advanced STEAM Curriculum',
            'Gifted & Talented Program',
            'Small Class Sizes (12:1 Ratio)',
            'Individualized Learning Plans',
            'Project-Based Learning',
          ],
          itemColor: normalizeColor(
            section.data?.features?.left?.itemColor || '#212121'
          ),
          iconColor: normalizeColor(
            section.data?.features?.left?.iconColor || '#52c41a'
          ),
          backgroundColor: normalizeColor(
            section.data?.features?.left?.backgroundColor || '#ffffff'
          ),
        },
        right: {
          title: section.data?.features?.right?.title || 'Campus & Programs',
          titleColor: normalizeColor(
            section.data?.features?.right?.titleColor || '#1f2937'
          ),
          titleFontSize:
            Number(section.data?.features?.right?.titleFontSize) || 20,
          titleFontWeight:
            section.data?.features?.right?.titleFontWeight || '700',
          items: section.data?.features?.right?.items || [
            'State-of-the-Art Facilities',
            'Leadership Development',
            'Extracurricular Activities',
            'College Preparation',
            'Community Partnerships',
          ],
          itemColor: normalizeColor(
            section.data?.features?.right?.itemColor || '#212121'
          ),
          iconColor: normalizeColor(
            section.data?.features?.right?.iconColor || '#1890ff'
          ),
          backgroundColor: normalizeColor(
            section.data?.features?.right?.backgroundColor || '#ffffff'
          ),
        },
      },

      // Image Grids
      thumbnailGrid: {
        show: section.data?.thumbnailGrid?.show ?? true,
        images:
          section.data?.thumbnailGrid?.images?.map((img, index) => ({
            ...img,
            _id: img.id || `thumb-${index}`,
          })) || [],
        gridCols: section.data?.thumbnailGrid?.gridCols || {
          mobile: 2,
          tablet: 3,
          desktop: 3,
        },
        gap: section.data?.thumbnailGrid?.gap || 16,
        height: section.data?.thumbnailGrid?.height || 160,
      },

      bottomGrid: {
        show: section.data?.bottomGrid?.show ?? true,
        images:
          section.data?.bottomGrid?.images?.map((img, index) => ({
            ...img,
            _id: img.id || `bottom-${index}`,
          })) || [],
        gridCols: section.data?.bottomGrid?.gridCols || {
          mobile: 1,
          tablet: 2,
          desktop: 2,
        },
        gap: section.data?.bottomGrid?.gap || 32,
        height: section.data?.bottomGrid?.height || 288,
      },
    }),
    [section]
  );

  useEffect(() => {
    const initialImageStates = {};

    // Initialize thumbnail image states
    section.data?.thumbnailGrid?.images?.forEach((img, index) => {
      const imgId = img.id || `thumb-${index}`;
      initialImageStates[imgId] = createImageState(img.src || img.url);
    });

    // Initialize bottom grid image states
    section.data?.bottomGrid?.images?.forEach((img, index) => {
      const imgId = img.id || `bottom-${index}`;
      initialImageStates[imgId] = createImageState(img.src || img.url);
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

  // Preview data preparation
  const preparePreviewData = useCallback(
    (values) => {
      const prepareImages = (images) => {
        return images.map((img, index) => {
          const imgId = img._id || img.id;
          const imageState = imageStates[imgId];

          return {
            id: imgId,
            title: img.title,
            src:
              imageState?.status === IMAGE_STATUS.REMOVE
                ? null
                : imageState?.file
                ? 'UPLOAD_NEW'
                : img.src || img.url,
          };
        });
      };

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
        features: values.features,
        thumbnailGrid: {
          ...values.thumbnailGrid,
          images: prepareImages(values.thumbnailGrid.images),
        },
        bottomGrid: {
          ...values.bottomGrid,
          images: prepareImages(values.bottomGrid.images),
        },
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
      const prepareImagesForSave = (images) => {
        return images.map((img, index) => {
          const imgId = img._id || img.id;
          const imageState = imageStates[imgId];

          let srcValue = img.src || img.url;

          if (imageState?.status === IMAGE_STATUS.REMOVE) {
            srcValue = null;
          } else if (imageState?.file) {
            srcValue = 'UPLOAD_NEW';
          }

          return {
            id: imgId,
            title: img.title,
            src: srcValue,
          };
        });
      };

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
        features: values.features,
        thumbnailGrid: {
          ...values.thumbnailGrid,
          images: prepareImagesForSave(values.thumbnailGrid.images),
        },
        bottomGrid: {
          ...values.bottomGrid,
          images: prepareImagesForSave(values.bottomGrid.images),
        },
      };

      formData.append('data', JSON.stringify(data));

      // Add image files to FormData
      const allImages = [
        ...values.thumbnailGrid.images,
        ...values.bottomGrid.images,
      ];

      allImages.forEach((img, index) => {
        const imgId = img._id || img.id;
        const imageState = imageStates[imgId];

        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`image_${imgId}`, imageState.file);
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
      Object.keys(imageStates).forEach((imgId) => {
        resetImageStates[imgId] = createImageState(
          imageStates[imgId].url,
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
    const allImages = [
      ...initialValues.thumbnailGrid.images,
      ...initialValues.bottomGrid.images,
    ];

    allImages.forEach((img) => {
      const imgId = img._id || img.id;
      resetImageStates[imgId] = createImageState(img.src || img.url);
    });
    setImageStates(resetImageStates);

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
            Highlight Box Settings
          </Divider>
          <HighlightBoxSettings form={form} />

          <Divider className="divider-style pt-4">Features Settings</Divider>
          <FeaturesSettings form={form} />

          <Divider className="divider-style pt-4">Image Grids Settings</Divider>
          <ImageGridSettings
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

export default BestChoiceSection;
