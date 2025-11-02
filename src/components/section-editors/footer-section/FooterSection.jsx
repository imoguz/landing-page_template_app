'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import GeneralSettings from '../common/GeneralSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import FooterSettings from './FooterSettings';
import {
  DEFAULT_FONT,
  DEFAULT_ANIMATION,
  SPACING_OPTIONS,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';

const FooterSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [logoImageState, setLogoImageState] = useState(createImageState());

  const initialValues = useMemo(
    () => ({
      isActive: section.isActive,
      title: section.title || '',

      // Colors & Background
      backgroundColor:
        normalizeColor(section.data?.backgroundColor) || '#010e24',
      textColor: normalizeColor(section.data?.textColor) || '#F5F5F5',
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

      // Footer Content
      logo: {
        image: section.data?.logo?.image || '/altin-grocery_logo.jpg',
        width: section.data?.logo?.width || 200,
        height: section.data?.logo?.height || 50,
      },
      companyDescription:
        section.data?.companyDescription ||
        'Your trusted source for authentic Turkish and halal products in the Dallas–Fort Worth area.',

      // Social Media
      socialMedia: {
        showSocialMedia: section.data?.socialMedia?.showSocialMedia ?? true,
        facebookUrl:
          section.data?.socialMedia?.facebookUrl ||
          'https://www.facebook.com/altingrocery',
        instagramUrl:
          section.data?.socialMedia?.instagramUrl ||
          'https://www.instagram.com/altingrocery/',
        youtubeUrl:
          section.data?.socialMedia?.youtubeUrl ||
          'https://www.youtube.com/@AltinGrocery',
      },

      // Navigation Columns
      navigationColumns: section.data?.navigationColumns || [
        {
          title: 'Shop Categories',
          items: [
            'List Menu Item-1',
            'List Menu Item-2',
            'List Menu Item-3',
            'List Menu Item-4',
            'List Menu Item-5',
          ],
        },
        {
          title: 'Why Shop With Us',
          items: [
            'List Menu Item-1',
            'List Menu Item-2',
            'List Menu Item-3',
            'List Menu Item-4',
            'List Menu Item-5',
            'List Menu Item-6',
          ],
        },
      ],

      // Right Column Content
      rightColumn: {
        headline: section.data?.rightColumn?.headline || 'Headline',
        description:
          section.data?.rightColumn?.description ||
          'A paragraph text to place footer',
        showCta: section.data?.rightColumn?.showCta ?? true,
        ctaText: section.data?.rightColumn?.ctaText || 'Get a Free Quote',
        ctaLink: section.data?.rightColumn?.ctaLink || '#contact',
        showWorkingHours: section.data?.rightColumn?.showWorkingHours ?? true,
        workingHours: section.data?.rightColumn?.workingHours || [
          { day: 'Mon-Fri', hours: '9 am – 5 pm' },
          { day: 'Sat', hours: '10 am – 3 pm' },
          { day: 'Sun', hours: 'Closed' },
        ],
      },

      // Footer Bottom Text
      footerBottomText:
        section.data?.footerBottomText ||
        'The Best Turkish Grocery Market & Halalf Foods Shop in Dallas- Fort Worth Area.',

      // Styling
      styling: {
        linkColor:
          normalizeColor(section.data?.styling?.linkColor) || '#F5F5F5',
        linkHoverColor:
          normalizeColor(section.data?.styling?.linkHoverColor) || '#ffa500',
        accentColor:
          normalizeColor(section.data?.styling?.accentColor) || '#ffa500',
        ctaBackground: section.data?.styling?.ctaBackground || 'gradient',
        ctaGradientFrom:
          normalizeColor(section.data?.styling?.ctaGradientFrom) || '#ffd532',
        ctaGradientTo:
          normalizeColor(section.data?.styling?.ctaGradientTo) || '#ffdd54',
        ctaTextColor:
          normalizeColor(section.data?.styling?.ctaTextColor) || '#001c8f',
        workingHoursBackground:
          normalizeColor(section.data?.styling?.workingHoursBackground) ||
          'rgba(255, 255, 255, 0.05)',
      },
    }),
    [section]
  );

  useEffect(() => {
    setLogoImageState(createImageState(section.data?.logo?.image));
    setHasUnsavedChanges(false);
    setFormValues(initialValues);
    setIsPreviewMode(false);
  }, [section._id]);

  const handleFormChange = useCallback(
    (changedValues, allValues) => {
      setFormValues(allValues);

      const hasImageChanges = logoImageState.status !== IMAGE_STATUS.IDLE;
      const hasFormChanges =
        JSON.stringify(allValues) !== JSON.stringify(initialValues);

      setHasUnsavedChanges(hasFormChanges || hasImageChanges);
    },
    [initialValues, logoImageState]
  );

  const handleLogoImageChange = useCallback((imageState) => {
    setLogoImageState(imageState);
    setHasUnsavedChanges(true);
  }, []);

  const handleLogoImageRemove = useCallback(() => {
    setLogoImageState(createImageState(null, IMAGE_STATUS.REMOVE));
    setHasUnsavedChanges(true);
  }, []);

  // Preview data
  const preparePreviewData = useCallback(
    (values) => {
      const logoImage =
        logoImageState?.status === IMAGE_STATUS.REMOVE
          ? null
          : logoImageState?.file
          ? 'UPLOAD_NEW'
          : values.logo?.image;

      return {
        logo: {
          ...values.logo,
          image: logoImage,
        },
        companyDescription: values.companyDescription,
        socialMedia: values.socialMedia,
        navigationColumns: values.navigationColumns,
        rightColumn: values.rightColumn,
        footerBottomText: values.footerBottomText,
        styling: values.styling,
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
    },
    [logoImageState]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();

      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      // Prepare logo data
      let logoImageValue = values.logo?.image;
      if (logoImageState?.status === IMAGE_STATUS.REMOVE) {
        logoImageValue = null;
      } else if (logoImageState?.file) {
        logoImageValue = 'UPLOAD_NEW';
      }

      const data = {
        logo: {
          ...values.logo,
          image: logoImageValue,
        },
        companyDescription: values.companyDescription,
        socialMedia: values.socialMedia,
        navigationColumns: values.navigationColumns,
        rightColumn: values.rightColumn,
        footerBottomText: values.footerBottomText,
        styling: values.styling,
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

      // Add logo image file to FormData
      if (
        logoImageState?.file &&
        (logoImageState.status === IMAGE_STATUS.CREATE ||
          logoImageState.status === IMAGE_STATUS.UPDATE)
      ) {
        formData.append('logo', logoImageState.file);
      }

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Footer section updated successfully!');
      setLogoImageState(
        createImageState(logoImageState.url, IMAGE_STATUS.IDLE)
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
    setLogoImageState(createImageState(initialValues.logo?.image));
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

          <Divider className="divider-style pt-4">Footer Content</Divider>
          <FooterSettings
            form={form}
            logoImageState={logoImageState}
            onLogoImageChange={handleLogoImageChange}
            onLogoImageRemove={handleLogoImageRemove}
          />
        </Form>
      )}
    </div>
  );
};

export default FooterSection;
