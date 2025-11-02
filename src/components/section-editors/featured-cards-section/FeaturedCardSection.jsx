'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Form, Divider, Button } from 'antd';
import { EyeOutlined, EditOutlined } from '@ant-design/icons';
import { useUpdateSectionMutation } from '@/rtk/api/projectApi';
import { notify } from '@/utils/helpers';
import SaveDiscardBar from '@/components/common/SaveDiscardBar';
import HighlightBoxSettings from '../common-settings/HighlightBoxSettings';
import CardsSettings from './CardsSettings';
import SectionRenderer from '@/components/section-renderer/SectionRenderer';
import {
  IMAGE_STATUS,
  createImageState,
  getFormFeaturedCardSectionDefaultValues,
} from '@/utils/constants';
import SectionHeaderSettings from '../common-settings/SectionHeaderSettings';
import SectionLayoutSettings from '../common-settings/SectionLayoutSettings';

const FeaturedCardsSection = ({ section, projectId }) => {
  const [form] = Form.useForm();
  const [updateSection, { isLoading }] = useUpdateSectionMutation();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [previewState, setPreviewState] = useState({
    isActive: false,
    data: null,
  });

  const [imageStates, setImageStates] = useState({});

  const initialValues = useMemo(
    () => getFormFeaturedCardSectionDefaultValues(section),
    [section]
  );

  useEffect(() => {
    // Initialize image states
    const initialCardStates = {};
    section.data?.cards?.forEach((card, index) => {
      const cardId = card.id || `card-${index}`;
      initialCardStates[cardId] = createImageState(
        card.image?.url || card.image
      );
    });

    setImageStates(initialCardStates);
    setHasUnsavedChanges(false);
    setPreviewState({ isActive: false, data: null });
    form.resetFields();
    form.setFieldsValue(initialValues);
  }, [section._id, form, initialValues]);

  const handleCardImageChange = useCallback((cardId, imageState) => {
    setImageStates((prev) => ({
      ...prev,
      [cardId]: imageState,
    }));
    setHasUnsavedChanges(true);
  }, []);

  const handleCardImageRemove = useCallback((cardId) => {
    setImageStates((prev) => ({
      ...prev,
      [cardId]: createImageState(null, IMAGE_STATUS.REMOVE),
    }));
    setHasUnsavedChanges(true);
  }, []);

  const preparePreviewData = useCallback(
    (values) => {
      const cardsData = values.cards.map((card, index) => {
        const cardId = card._id || card.id;
        const imageState = imageStates[cardId];

        return {
          id: cardId,
          title: card.title,
          subtitle: card.subtitle,
          description: card.description,
          image:
            imageState?.status === IMAGE_STATUS.REMOVE
              ? null
              : imageState?.file
              ? 'UPLOAD_NEW'
              : card.image,
        };
      });

      return {
        layout: values.layout,
        header: values.header,
        highlightBox: values.highlightBox,
        gridConfig: values.gridConfig,
        cardsStyle: values.cardsStyle,
        cards: cardsData,
        cardsAnimationType: values.cardsAnimationType,
      };
    },
    [imageStates]
  );

  const togglePreviewMode = useCallback(() => {
    if (previewState.isActive) {
      // Preview' to edit
      setPreviewState({ isActive: false, data: null });
    } else {
      // Edit to preview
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

      // Prepare cards data
      const cardsData = values.cards.map((card) => {
        const cardId = card._id || card.id;
        const imageState = imageStates[cardId];

        let imageValue = card.image;

        if (imageState?.status === IMAGE_STATUS.REMOVE) {
          imageValue = null;
        } else if (imageState?.file) {
          imageValue = 'UPLOAD_NEW';
        }

        return {
          id: cardId,
          title: card.title,
          subtitle: card.subtitle,
          description: card.description,
          image: imageValue,
        };
      });

      // Add all fields to data object
      const data = {
        layout: values.layout,
        header: values.header,
        highlightBox: values.highlightBox,
        gridConfig: values.gridConfig,
        cardsStyle: values.cardsStyle,
        cards: cardsData,
        cardsAnimationType: values.cardsAnimationType,
      };

      formData.append('data', JSON.stringify(data));

      // Add image files to FormData
      values.cards.forEach((card, index) => {
        const cardId = card._id || card.id;
        const imageState = imageStates[cardId];

        if (
          imageState?.file &&
          (imageState.status === IMAGE_STATUS.CREATE ||
            imageState.status === IMAGE_STATUS.UPDATE)
        ) {
          formData.append(`cards_${index}`, imageState.file);
        }
      });

      await updateSection({
        projectId,
        sectionId: section._id,
        body: formData,
      }).unwrap();

      notify.success('Success', 'Section updated successfully!');

      // Reset image states
      const resetCardStates = {};
      Object.keys(imageStates).forEach((cardId) => {
        resetCardStates[cardId] = createImageState(
          imageStates[cardId].url,
          IMAGE_STATUS.IDLE
        );
      });
      setImageStates(resetCardStates);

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

    // Reset image states
    const resetCardStates = {};
    initialValues.cards.forEach((card) => {
      const cardId = card._id || card.id;
      resetCardStates[cardId] = createImageState(card.image?.url || card.image);
    });
    setImageStates(resetCardStates);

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
        className="fixed top-20 z-20 right-5 rounded-full "
      />

      {previewState.isActive ? (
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
          <Divider className="divider-style pt-4">Grid Cards Settings</Divider>
          <CardsSettings
            form={form}
            imageStates={imageStates}
            onCardImageChange={handleCardImageChange}
            onCardImageRemove={handleCardImageRemove}
          />
        </Form>
      )}
    </div>
  );
};

export default FeaturedCardsSection;
