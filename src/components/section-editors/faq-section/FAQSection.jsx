'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import SectionLayoutSettings from '../common-settings/SectionLayoutSettings';
import SectionHeaderSettings from '../common-settings/SectionHeaderSettings';
import HighlightBoxSettings from '../common-settings/HighlightBoxSettings';
import AccordionSettings from './AccordionSettings';
import DecorativeElementsSettings from './DecorativeElementsSettings';
import { getFormFAQSectionDefaultValues } from '@/utils/constants';

const FAQSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [previewState, setPreviewState] = useState({
    isActive: false,
    data: null,
  });

  const initialValues = useMemo(
    () => getFormFAQSectionDefaultValues(section),
    [section]
  );

  useEffect(() => {
    setHasUnsavedChanges(false);
    setPreviewState({ isActive: false, data: null });
    form.resetFields();
    form.setFieldsValue(initialValues);
  }, [section._id, form, initialValues]);

  const preparePreviewData = useCallback((values) => {
    return {
      layout: values.layout,
      header: values.header,
      highlightBox: values.highlightBox,
      accordion: values.accordion,
      decorativeElements: values.decorativeElements,
    };
  }, []);

  const togglePreviewMode = useCallback(() => {
    if (previewState.isActive) {
      setPreviewState({ isActive: false, data: null });
    } else {
      const currentValues = form.getFieldsValue();
      const previewData = preparePreviewData(currentValues);
      setPreviewState({ isActive: true, data: previewData });
    }
  }, [previewState.isActive, form, preparePreviewData]);

  const handleSave = async (values) => {
    try {
      const formData = new FormData();
      formData.append('isActive', values.isActive);
      formData.append('title', values.title);

      const data = {
        layout: values.layout,
        header: values.header,
        highlightBox: values.highlightBox,
        accordion: values.accordion,
        decorativeElements: values.decorativeElements,
      };

      formData.append('data', JSON.stringify(data));

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'FAQ section updated successfully!');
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

  const previewSection = useMemo(
    () => ({
      ...section,
      data: previewState.data,
      isActive: true,
    }),
    [section, previewState.data]
  );

  if (!section?._id || !projectId) return null;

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
        icon={previewState.isActive ? <EditOutlined /> : <EyeOutlined />}
        onClick={togglePreviewMode}
        className="fixed top-20 z-20 right-5 rounded-full"
      />

      {previewState.isActive ? (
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
          onValuesChange={() => setHasUnsavedChanges(true)}
          className="space-y-6"
        >
          <Divider className="divider-style pt-1">
            Section Layout Settings
          </Divider>
          <SectionLayoutSettings form={form} />

          <Divider className="divider-style pt-4">Header Settings</Divider>
          <SectionHeaderSettings form={form} />

          <Divider className="divider-style pt-4">
            Highlight Box Settings
          </Divider>
          <HighlightBoxSettings form={form} />

          <Divider className="divider-style pt-4">Accordion Settings</Divider>
          <AccordionSettings form={form} />

          <Divider className="divider-style pt-4">Decorative Elements</Divider>
          <DecorativeElementsSettings form={form} />
        </Form>
      )}
    </div>
  );
};

export default FAQSection;
