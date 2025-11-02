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
import HighlightsContentSettings from './HighlightsContentSettings';
import {
  IMAGE_STATUS,
  createImageState,
  getFormHighlightsSectionDefaultValues,
} from '@/utils/constants';

const HighlightsSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [previewState, setPreviewState] = useState({
    isActive: false,
    data: null,
  });

  const [imageStates, setImageStates] = useState({});

  const initialValues = useMemo(
    () => getFormHighlightsSectionDefaultValues(section),
    [section]
  );

  useEffect(() => {
    // Initialize image states - FEATURED CARDS PATTERN
    const initialImageStates = {};
    const imagesArray = Array.isArray(section.data?.images)
      ? section.data.images
      : [];

    imagesArray.forEach((img, index) => {
      const imageId = img._id || img.id || `image-${index}`;
      initialImageStates[imageId] = createImageState(
        img.image?.url || img.image
      );
    });

    setImageStates(initialImageStates);
    setHasUnsavedChanges(false);
    setPreviewState({ isActive: false, data: null });
    form.resetFields();
    form.setFieldsValue(initialValues);
  }, [section._id, form, initialValues]);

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

  const preparePreviewData = useCallback(
    (values) => {
      // FEATURED CARDS PATTERN - images array kontrolü
      const imagesArray = Array.isArray(values.images) ? values.images : [];

      const imagesData = imagesArray.map((img, index) => {
        const imageId = img._id || img.id || `image-${index}`;
        const imageState = imageStates[imageId];

        return {
          id: imageId,
          title: img.title || '',
          description: img.description || '',
          image:
            imageState?.status === IMAGE_STATUS.REMOVE
              ? null
              : imageState?.file
              ? 'UPLOAD_NEW'
              : img.image,
        };
      });

      return {
        layout: values.layout,
        header: values.header,
        highlightBox: values.highlightBox,
        accordion: values.accordion,
        images: imagesData,
        imageGrid: values.imageGrid,
        sectionLayout: values.sectionLayout,
      };
    },
    [imageStates]
  );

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

      // FEATURED CARDS PATTERN - images array kontrolü
      const imagesArray = Array.isArray(values.images) ? values.images : [];

      const imagesData = imagesArray.map((img, index) => {
        const imageId = img._id || img.id || `image-${index}`;
        const imageState = imageStates[imageId];

        let imageValue = img.image;

        if (imageState?.status === IMAGE_STATUS.REMOVE) {
          imageValue = null;
        } else if (imageState?.file) {
          imageValue = 'UPLOAD_NEW';
        }

        return {
          id: imageId,
          title: img.title || '',
          description: img.description || '',
          image: imageValue,
        };
      });

      const data = {
        layout: values.layout,
        header: values.header,
        highlightBox: values.highlightBox,
        accordion: values.accordion,
        imageGrid: values.imageGrid,
        images: imagesData, // Bu artık her zaman array
        sectionLayout: values.sectionLayout,
      };

      formData.append('data', JSON.stringify(data));

      // FEATURED CARDS PATTERN - file upload
      imagesArray.forEach((img, index) => {
        const imageId = img._id || img.id || `image-${index}`;
        const imageState = imageStates[imageId];

        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`images_${index}`, imageState.file);
        }
      });

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Highlights section updated successfully!');

      // Reset image states - FEATURED CARDS PATTERN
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

    // Reset image states - FEATURED CARDS PATTERN
    const imagesArray = Array.isArray(initialValues.images)
      ? initialValues.images
      : [];
    const resetImageStates = {};

    imagesArray.forEach((img, index) => {
      const imageId = img._id || img.id || `image-${index}`;
      resetImageStates[imageId] = createImageState(img.image?.url || img.image);
    });

    setImageStates(resetImageStates);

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
