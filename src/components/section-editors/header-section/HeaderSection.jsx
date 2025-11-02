'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify, normalizeColor, getImageUrl } from '@/utils/helpers';
import { prepareImageData, appendImageToFormData } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import NavigationSettings from './NavigationSettings';
import LogoSettings from './LogoSettings';
import {
  DEFAULT_FONT,
  SPACING_OPTIONS,
  DEFAULT_ANIMATION,
  DEFAULT_FONTSIZE,
} from '@/utils/options';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import GeneralSettings from './GeneralSettings';
import HeroTextSettings from './HeroTextSettings';
import ButtonSettings from './ButtonSettings';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';

export default function HeaderSection({ section, projectId, project }) {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [logoImageState, setLogoImageState] = useState(createImageState());
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [previewData, setPreviewData] = useState(null);

  const initialValues = useMemo(
    () => ({
      // Header General Settings
      isActive: section.isActive,
      title: section.title || '',

      // Typography
      fontFamily: section.data?.fontFamily || DEFAULT_FONT,
      fontSize: Number(section.data?.fontSize) || DEFAULT_FONTSIZE,
      textColor: normalizeColor(section.data?.textColor),

      // Background
      backgroundType: section.data?.backgroundType || 'solid',
      backgroundColor: normalizeColor(section.data?.backgroundColor),
      backgroundGradientTo: normalizeColor(section.data?.backgroundGradientTo),
      gradientDirection: section.data?.gradientDirection || 'to right',

      // Layout & Spacing
      maxWidth: section.data?.maxWidth,
      paddingTop:
        section.data?.paddingTop ?? SPACING_OPTIONS.paddingTop.defaultValue,
      paddingBottom:
        section.data?.paddingBottom ??
        SPACING_OPTIONS.paddingBottom.defaultValue,
      paddingLeft:
        section.data?.paddingLeft ?? SPACING_OPTIONS.paddingLeft.defaultValue,
      paddingRight:
        section.data?.paddingRight ?? SPACING_OPTIONS.paddingRight.defaultValue,
      marginTop:
        section.data?.marginTop ?? SPACING_OPTIONS.marginTop.defaultValue,
      marginBottom:
        section.data?.marginBottom ?? SPACING_OPTIONS.marginBottom.defaultValue,

      // Animation
      animationType: section.data?.animationType || DEFAULT_ANIMATION.value,

      // Logo Settings
      logo: {
        url: section.data?.logo?.url,
        width: section.data?.logo?.width || 190,
        height: section.data?.logo?.height || 95,
        paddingX: section.data?.logo?.paddingX || 0,
        paddingY: section.data?.logo?.paddingY || 0,
      },

      // Hero Text
      heroText: {
        text:
          section.data?.heroText?.text ||
          'The Fastest Custom T-shirt Printing & DTF Services in Atlanta. Better Quality with Whole Sale Price',
        fontSize: Number(section.data?.heroText?.fontSize) || 26,
        fontWeight: section.data?.heroText?.fontWeight || '600',
        color: normalizeColor(section.data?.heroText?.color),
        alignment: section.data?.heroText?.alignment || 'center',
      },

      // Buttons
      buttons: {
        quoteButton: {
          text: section.data?.buttons?.quoteButton?.text || 'Get a Free Quote',
          backgroundColor: normalizeColor(
            section.data?.buttons?.quoteButton?.backgroundColor
          ),
          gradientTo: normalizeColor(
            section.data?.buttons?.quoteButton?.gradientTo
          ),
          textColor: normalizeColor(
            section.data?.buttons?.quoteButton?.textColor
          ),
          showIcon: section.data?.buttons?.quoteButton?.showIcon ?? true,
        },
        phoneButton: {
          text: section.data?.buttons?.phoneButton?.text || '(678) 845-6864',
          backgroundColor: normalizeColor(
            section.data?.buttons?.phoneButton?.backgroundColor
          ),
          gradientTo: normalizeColor(
            section.data?.buttons?.phoneButton?.gradientTo
          ),
          textColor: normalizeColor(
            section.data?.buttons?.phoneButton?.textColor
          ),
          showIcon: section.data?.buttons?.phoneButton?.showIcon ?? true,
          phoneNumber:
            section.data?.buttons?.phoneButton?.phoneNumber || '+16788456864',
        },
      },

      // Navigation
      navigation: {
        backgroundColor: normalizeColor(
          section.data?.navigation?.backgroundColor
        ),
        textColor: normalizeColor(section.data?.navigation?.textColor),
        hoverColor: normalizeColor(section.data?.navigation?.hoverColor),
        fontSize: Number(section.data?.navigation?.fontSize) || 16,
        fontWeight: section.data?.navigation?.fontWeight || '600',
        items: section.data?.navigation?.items || [],
      },

      // Mobile Settings
      mobileMenu: {
        backgroundColor: normalizeColor(
          section.data?.mobileMenu?.backgroundColor
        ),
        textColor: normalizeColor(section.data?.mobileMenu?.textColor),
      },
    }),
    [section]
  );

  useEffect(() => {
    if (section.data?.logo?.url) {
      const fullUrl = getImageUrl(section.data.logo.url);
      setLogoImageState(createImageState(fullUrl, IMAGE_STATUS.IDLE));
    } else {
      setLogoImageState(createImageState());
    }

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
    [initialValues, logoImageState.status]
  );

  const handleLogoChange = useCallback((imageState) => {
    console.log('Logo image state changed:', imageState);
    setLogoImageState(imageState);
    setHasUnsavedChanges(true);
  }, []);

  const preparePreviewData = useCallback(
    (values) => {
      let logoUrl;
      if (logoImageState.status === IMAGE_STATUS.REMOVE) {
        logoUrl = null;
      } else if (logoImageState.file) {
        logoUrl = URL.createObjectURL(logoImageState.file);
      } else if (logoImageState.url) {
        logoUrl = logoImageState.url;
      } else {
        logoUrl = values.logo?.url;
      }

      return {
        // General Settings
        fontFamily: values.fontFamily,
        fontSize: Number(values.fontSize) || 16,
        textColor: values.textColor,

        // Background
        backgroundType: values.backgroundType,
        backgroundColor: values.backgroundColor,
        backgroundGradientTo: values.backgroundGradientTo,
        gradientDirection: values.gradientDirection,

        // Layout & Spacing
        maxWidth: values.maxWidth,
        paddingTop: values.paddingTop,
        paddingBottom: values.paddingBottom,
        paddingLeft: values.paddingLeft,
        paddingRight: values.paddingRight,
        marginTop: values.marginTop,
        marginBottom: values.marginBottom,

        // Animation
        animationType: values.animationType,

        // Logo
        logo: {
          url: logoUrl,
          width: values.logo?.width,
          height: values.logo?.height,
          paddingX: values.logo?.paddingX,
          paddingY: values.logo?.paddingY,
        },

        // Hero Text
        heroText: values.heroText,

        // Buttons
        buttons: values.buttons,

        // Navigation
        navigation: values.navigation,

        // Mobile Settings
        mobileMenu: values.mobileMenu,
      };
    },
    [logoImageState]
  );

  const handleSave = async (values) => {
    try {
      const formData = new FormData();
      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      const logoUrl = prepareImageData(logoImageState, section.data?.logo?.url);
      appendImageToFormData(formData, logoImageState, 'logo');

      const data = {
        // General Settings
        fontFamily: values.fontFamily,
        fontSize: values.fontSize || 16,
        textColor: values.textColor,

        // Background
        backgroundType: values.backgroundType,
        backgroundColor: values.backgroundColor,
        backgroundGradientTo: values.backgroundGradientTo,
        gradientDirection: values.gradientDirection,

        // Layout & Spacing
        maxWidth: values.maxWidth,
        paddingTop: values.paddingTop,
        paddingBottom: values.paddingBottom,
        paddingLeft: values.paddingLeft,
        paddingRight: values.paddingRight,
        marginTop: values.marginTop,
        marginBottom: values.marginBottom,

        // Animation
        animationType: values.animationType,

        // Logo
        logo: {
          url: logoUrl,
          width: values.logo?.width,
          height: values.logo?.height,
          paddingX: values.logo?.paddingX,
          paddingY: values.logo?.paddingY,
        },

        // Hero Text
        heroText: values.heroText,

        // Buttons
        buttons: values.buttons,

        // Navigation
        navigation: values.navigation,

        // Mobile Settings
        mobileMenu: values.mobileMenu,
      };

      formData.append('data', JSON.stringify(data));

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Header section updated successfully!');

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

    if (section.data?.logo?.url) {
      setLogoImageState(
        createImageState(getImageUrl(section.data.logo.url), IMAGE_STATUS.IDLE)
      );
    } else {
      setLogoImageState(createImageState());
    }

    setHasUnsavedChanges(false);
    notify.info('Info', 'Changes discarded');
  }, [form, initialValues, section.data?.logo?.url]);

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
          <Divider className="divider-style pt-1">Section Settings</Divider>
          <GeneralSettings form={form} />

          <Divider className="divider-style pt-4">Logo Settings</Divider>
          <LogoSettings
            form={form}
            logoImageState={logoImageState}
            onLogoChange={handleLogoChange}
          />

          <Divider className="divider-style pt-4">Hero Text Settings</Divider>
          <HeroTextSettings form={form} />

          <Divider className="divider-style pt-4">Button Settings</Divider>
          <ButtonSettings form={form} />

          <Divider className="divider-style pt-4">Navigation Settings</Divider>
          <NavigationSettings form={form} project={project} />
        </Form>
      )}
    </div>
  );
}
