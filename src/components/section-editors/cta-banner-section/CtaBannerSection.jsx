'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import CTASettings from './CTASettings';
import BannerSettings from './BannerSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';

const CTABannerSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);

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

      // Banner Settings
      banner: {
        backgroundImage:
          section.data?.banner?.backgroundImage || '/molecules.jpg',
        backgroundSize: section.data?.banner?.backgroundSize || 'cover',
        backgroundPosition:
          section.data?.banner?.backgroundPosition || 'center',
        overlayColor:
          normalizeColor(section.data?.banner?.overlayColor) ||
          'rgba(0,0,0,0.3)',
        borderRadius: Number(section.data?.banner?.borderRadius) || 16,
        paddingX: Number(section.data?.banner?.paddingX) || 32,
        paddingY: Number(section.data?.banner?.paddingY) || 24,
      },

      // Content Settings
      content: {
        text:
          section.data?.content?.text ||
          'Contact us today to request more information. Enrollment for 2025-2026 is now open, but spots are limited! Hurry up!',
        textColor:
          normalizeColor(section.data?.content?.textColor) || '#ffffff',
        fontSize: Number(section.data?.content?.fontSize) || 18,
        fontWeight: section.data?.content?.fontWeight || '300',
        alignment: section.data?.content?.alignment || 'center',
        maxWidth: section.data?.content?.maxWidth,
      },

      // CTA Buttons
      buttons: section.data?.buttons || [
        {
          id: 'quote-btn',
          text: 'Get a Free Quote',
          type: 'scroll',
          target: 'contact',
          backgroundColor:
            normalizeColor(section.data?.buttons?.[0]?.backgroundColor) ||
            '#ffd532',
          textColor:
            normalizeColor(section.data?.buttons?.[0]?.textColor) || '#001c8f',
          gradientTo:
            normalizeColor(section.data?.buttons?.[0]?.gradientTo) || '#ffdd54',
          icon: 'arrow',
          showIcon: true,
        },
        {
          id: 'call-btn',
          text: 'Call Us Now',
          type: 'phone',
          phoneNumber: '+16788456864',
          backgroundColor:
            normalizeColor(section.data?.buttons?.[1]?.backgroundColor) ||
            '#ffd532',
          textColor:
            normalizeColor(section.data?.buttons?.[1]?.textColor) || '#001c8f',
          gradientTo:
            normalizeColor(section.data?.buttons?.[1]?.gradientTo) || '#ffdd54',
          icon: 'phone',
          showIcon: true,
        },
      ],

      // Button Styling
      buttonStyle: {
        height: Number(section.data?.buttonStyle?.height) || 42,
        borderRadius: Number(section.data?.buttonStyle?.borderRadius) || 8,
        fontSize: Number(section.data?.buttonStyle?.fontSize) || 14,
        fontWeight: section.data?.buttonStyle?.fontWeight || '500',
        shadow: section.data?.buttonStyle?.shadow || 'custom-shadow-1',
      },
    }),
    [section]
  );

  useEffect(() => {
    setHasUnsavedChanges(false);
    setFormValues(initialValues);
    setIsPreviewMode(false);
  }, [section._id]);

  const handleFormChange = useCallback(
    (changedValues, allValues) => {
      setFormValues(allValues);
      const hasFormChanges =
        JSON.stringify(allValues) !== JSON.stringify(initialValues);
      setHasUnsavedChanges(hasFormChanges);
    },
    [initialValues]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      const data = {
        banner: {
          backgroundImage: values.banner?.backgroundImage,
          backgroundSize: values.banner?.backgroundSize,
          backgroundPosition: values.banner?.backgroundPosition,
          overlayColor: values.banner?.overlayColor,
          borderRadius: values.banner?.borderRadius,
          paddingX: values.banner?.paddingX,
          paddingY: values.banner?.paddingY,
        },
        content: {
          text: values.content?.text,
          textColor: values.content?.textColor,
          fontSize: values.content?.fontSize,
          fontWeight: values.content?.fontWeight,
          alignment: values.content?.alignment,
          maxWidth: values.content?.maxWidth,
        },
        buttons: values.buttons?.map((button) => ({
          id: button.id,
          text: button.text,
          type: button.type,
          target: button.target,
          phoneNumber: button.phoneNumber,
          backgroundColor: button.backgroundColor,
          textColor: button.textColor,
          gradientTo: button.gradientTo,
          icon: button.icon,
          showIcon: button.showIcon,
        })),
        buttonStyle: {
          height: values.buttonStyle?.height,
          borderRadius: values.buttonStyle?.borderRadius,
          fontSize: values.buttonStyle?.fontSize,
          fontWeight: values.buttonStyle?.fontWeight,
          shadow: values.buttonStyle?.shadow,
        },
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
      };

      formData.append('data', JSON.stringify(data));

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Section updated successfully!');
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
    setHasUnsavedChanges(false);
    notify.info(
      'Changes Discarded',
      'Your unsaved changes have been discarded.'
    );
  }, [form, initialValues]);

  const handlePreview = useCallback(() => {
    const currentValues = form.getFieldsValue();
    setPreviewData(currentValues);
    setIsPreviewMode(true);
  }, [form]);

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

          <Divider className="divider-style pt-4">Banner Settings</Divider>
          <BannerSettings form={form} />

          <Divider className="divider-style pt-4">Content Settings</Divider>
          <CTASettings form={form} />
        </Form>
      )}
    </div>
  );
};

export default CTABannerSection;
