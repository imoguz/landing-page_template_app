// StatisticsSection.jsx
'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Form, Divider, Button, Row, Col } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import SectionTitleSettings from '../common/SectionTitleSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import StatisticsSettings from './StatisticsSettings';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';

const StatisticsSection = ({ section, projectId }) => {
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
      backgroundGradientFrom: normalizeColor(
        section.data?.backgroundGradientFrom || '#192c56'
      ),
      backgroundGradientTo: normalizeColor(
        section.data?.backgroundGradientTo || '#163e70'
      ),
      backgroundType: section.data?.backgroundType || 'gradient',
      gradientDirection: section.data?.gradientDirection || 'to bottom',
      textColor: normalizeColor(section.data?.textColor || '#ffffff'),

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

      // Logo Settings
      logo: {
        showLogo: section.data?.logo?.showLogo ?? true,
        image: section.data?.logo?.image || '/Horizon-Leadership-Academy.png',
        maxWidth: section.data?.logo?.maxWidth || 240,
        alignment: section.data?.logo?.alignment || 'center',
        linkUrl: section.data?.logo?.linkUrl || '#request-information',
        borderColor: normalizeColor(
          section.data?.logo?.borderColor || '#ffffff'
        ),
        backgroundColor: normalizeColor(
          section.data?.logo?.backgroundColor || 'rgba(255, 255, 255, 0.1)'
        ),
        hoverBorderColor: normalizeColor(
          section.data?.logo?.hoverBorderColor || '#FADD2E'
        ),
        hoverBackgroundColor: normalizeColor(
          section.data?.logo?.hoverBackgroundColor || 'rgba(255, 255, 255, 0.2)'
        ),
        borderRadius: section.data?.logo?.borderRadius || 12,
        padding: section.data?.logo?.padding || 16,
      },

      // Statistics Settings
      statistics: {
        items: section.data?.statistics?.items || [
          { value: '98%', label: 'Graduation Rate', id: 'stat-1' },
          { value: '24:1', label: 'Student-Teacher Ratio', id: 'stat-2' },
          { value: '15+', label: 'AP Courses Offered', id: 'stat-3' },
          { value: '$12M', label: 'Scholarships Awarded', id: 'stat-4' },
        ],
        gridConfig: section.data?.statistics?.gridConfig || {
          xs: 12,
          sm: 12,
          md: 6,
          lg: 6,
          gutterX: 16,
          gutterY: 16,
        },
        valueColor: normalizeColor(
          section.data?.statistics?.valueColor || '#FADD2E'
        ),
        valueFontSize: section.data?.statistics?.valueFontSize || 32,
        valueFontWeight: section.data?.statistics?.valueFontWeight || '700',
        labelColor: normalizeColor(
          section.data?.statistics?.labelColor || 'rgba(255, 255, 255, 0.9)'
        ),
        labelFontSize: section.data?.statistics?.labelFontSize || 14,
        labelFontWeight: section.data?.statistics?.labelFontWeight || '400',
        cardBackgroundColor: normalizeColor(
          section.data?.statistics?.cardBackgroundColor ||
            'rgba(255, 255, 255, 0.1)'
        ),
        cardBorderColor: normalizeColor(
          section.data?.statistics?.cardBorderColor ||
            'rgba(255, 255, 255, 0.1)'
        ),
        cardHoverBackgroundColor: normalizeColor(
          section.data?.statistics?.cardHoverBackgroundColor ||
            'rgba(255, 255, 255, 0.2)'
        ),
        cardHoverBorderColor: normalizeColor(
          section.data?.statistics?.cardHoverBorderColor || '#FADD2E'
        ),
        cardBorderRadius: section.data?.statistics?.cardBorderRadius || 12,
        cardPadding: section.data?.statistics?.cardPadding || 16,
        linkUrl: section.data?.statistics?.linkUrl || '#request-information',
      },

      // Layout
      layout: section.data?.layout || 'logo-left', // 'logo-left', 'logo-right', 'logo-top', 'no-logo'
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

  // Preview data
  const preparePreviewData = useCallback((values) => {
    return {
      header: values.header,
      backgroundColor: values.backgroundColor,
      backgroundGradientFrom: values.backgroundGradientFrom,
      backgroundGradientTo: values.backgroundGradientTo,
      backgroundType: values.backgroundType,
      gradientDirection: values.gradientDirection,
      textColor: values.textColor,
      fontFamily: values.fontFamily,
      fontSize: values.fontSize,
      maxWidth: values.maxWidth,
      marginTop: values.marginTop,
      marginBottom: values.marginBottom,
      paddingTop: values.paddingTop,
      paddingBottom: values.paddingBottom,
      paddingLeft: values.paddingLeft,
      paddingRight: values.paddingRight,
      animationType: values.animationType,
      logo: values.logo,
      statistics: values.statistics,
      layout: values.layout,
    };
  }, []);

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      const data = {
        header: values.header,
        backgroundColor: values.backgroundColor,
        backgroundGradientFrom: values.backgroundGradientFrom,
        backgroundGradientTo: values.backgroundGradientTo,
        backgroundType: values.backgroundType,
        gradientDirection: values.gradientDirection,
        textColor: values.textColor,
        fontFamily: values.fontFamily,
        fontSize: values.fontSize,
        maxWidth: values.maxWidth,
        marginTop: values.marginTop,
        marginBottom: values.marginBottom,
        paddingTop: values.paddingTop,
        paddingBottom: values.paddingBottom,
        paddingLeft: values.paddingLeft,
        paddingRight: values.paddingRight,
        animationType: values.animationType,
        logo: values.logo,
        statistics: values.statistics,
        layout: values.layout,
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

          <Divider className="divider-style pt-4">Statistics Settings</Divider>
          <StatisticsSettings form={form} />
        </Form>
      )}
    </div>
  );
};

export default StatisticsSection;
