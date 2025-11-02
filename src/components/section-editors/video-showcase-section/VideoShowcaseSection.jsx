'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import VideoSettings from './VideoSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import SectionTitleSettings from '../common/SectionTitleSettings';

const VideoShowcaseSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [thumbnailImageState, setThumbnailImageState] = useState(
    createImageState()
  );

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
          text:
            section.data?.header?.eyebrow?.text ||
            'Your Favorite Turkish Brands',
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
            'The Best and Biggest Turkish Market',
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
            'Opens in the Dallas–Fort Worth Metro Area',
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

      // Video Settings
      video: {
        youtubeUrl:
          section.data?.video?.youtubeUrl ||
          'https://www.youtube.com/embed/XLkcQT-1neo',
        thumbnailImage:
          section.data?.video?.thumbnailImage || '/Altin_Grocery_Dallas.jpg',
        playButton: {
          size: section.data?.video?.playButton?.size || 80,
          backgroundColor: normalizeColor(
            section.data?.video?.playButton?.backgroundColor || '#ffffff'
          ),
          iconColor: normalizeColor(
            section.data?.video?.playButton?.iconColor || '#f07b3f'
          ),
          hoverScale: section.data?.video?.playButton?.hoverScale || 1.1,
          opacity: section.data?.video?.playButton?.opacity || 0.9,
        },
        overlay: {
          backgroundColor: normalizeColor(
            section.data?.video?.overlay?.backgroundColor || '#000000'
          ),
          opacity: section.data?.video?.overlay?.opacity || 0.3,
          hoverOpacity: section.data?.video?.overlay?.hoverOpacity || 0.4,
        },
        container: {
          borderRadius: section.data?.video?.container?.borderRadius || 16,
          maxWidth: section.data?.video?.container?.maxWidth || 1290,
          shadow: section.data?.video?.container?.shadow || 'custom-shadow-3',
        },
        animation: {
          type: section.data?.video?.animation?.type || 'scaleUp',
          duration: section.data?.video?.animation?.duration || 0.6,
          delay: section.data?.video?.animation?.delay || 0.2,
        },
      },
    }),
    [section]
  );

  useEffect(() => {
    setThumbnailImageState(
      createImageState(
        section.data?.video?.thumbnailImage || '/Altin_Grocery_Dallas.jpg'
      )
    );
    setHasUnsavedChanges(false);
    setFormValues(initialValues);
    setIsPreviewMode(false);
  }, [section._id]);

  const handleFormChange = useCallback(
    (changedValues, allValues) => {
      setFormValues(allValues);

      const hasImageChanges = thumbnailImageState.status !== IMAGE_STATUS.IDLE;
      const hasFormChanges =
        JSON.stringify(allValues) !== JSON.stringify(initialValues);
      setHasUnsavedChanges(hasFormChanges || hasImageChanges);
    },
    [initialValues, thumbnailImageState]
  );

  const handleThumbnailImageChange = useCallback((imageState) => {
    setThumbnailImageState(imageState);
    setHasUnsavedChanges(true);
  }, []);

  const handleThumbnailImageRemove = useCallback(() => {
    setThumbnailImageState(createImageState(null, IMAGE_STATUS.REMOVE));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      const thumbnailImage =
        thumbnailImageState?.status === IMAGE_STATUS.REMOVE
          ? null
          : thumbnailImageState?.file
          ? 'UPLOAD_NEW'
          : values.video?.thumbnailImage;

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
        video: {
          ...values.video,
          thumbnailImage,
        },
      };
    },
    [thumbnailImageState]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      // Prepare video data
      const thumbnailImage =
        thumbnailImageState?.status === IMAGE_STATUS.REMOVE
          ? null
          : thumbnailImageState?.file
          ? 'UPLOAD_NEW'
          : values.video?.thumbnailImage;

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
        video: {
          ...values.video,
          thumbnailImage,
        },
      };

      formData.append('data', JSON.stringify(data));

      // Add thumbnail image file to FormData
      if (
        thumbnailImageState?.file &&
        (thumbnailImageState.status === IMAGE_STATUS.CREATE ||
          thumbnailImageState.status === IMAGE_STATUS.UPDATE)
      ) {
        formData.append('thumbnail', thumbnailImageState.file);
      }

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Section updated successfully!');
      setThumbnailImageState(
        createImageState(thumbnailImageState.url, IMAGE_STATUS.IDLE)
      );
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

    // Reset image state
    setThumbnailImageState(
      createImageState(
        initialValues.video?.thumbnailImage || '/Altin_Grocery_Dallas.jpg'
      )
    );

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

          <Divider className="divider-style pt-4">Video Settings</Divider>
          <VideoSettings
            form={form}
            thumbnailImageState={thumbnailImageState}
            onThumbnailImageChange={handleThumbnailImageChange}
            onThumbnailImageRemove={handleThumbnailImageRemove}
          />
        </Form>
      )}
    </div>
  );
};

export default VideoShowcaseSection;
