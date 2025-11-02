'use client';

import { useState, useEffect } from 'react';
import { Modal, Form, Input, Button, Collapse } from 'antd';
import {
  useCreateProjectMutation,
  useUpdateProjectMutation,
} from '@/rtk/api/projectApi';
import ImageUpload from '@/components/common/ImageUpload';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';
import { notify, getImageUrl, appendImageToFormData } from '@/utils/helpers';

const { Panel } = Collapse;

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/--+/g, '-');

// Helper to prepare scripts data
const prepareScriptsData = (scripts) => {
  if (!scripts) return null;

  const scriptsData = {};

  if (scripts.head?.trim()) {
    scriptsData.head = scripts.head.trim();
  }
  if (scripts.bodyStart?.trim()) {
    scriptsData.bodyStart = scripts.bodyStart.trim();
  }
  if (scripts.bodyEnd?.trim()) {
    scriptsData.bodyEnd = scripts.bodyEnd.trim();
  }

  return Object.keys(scriptsData).length > 0 ? scriptsData : null;
};

export default function ProjectFormModal({
  project = null,
  open = false,
  onSuccess,
  onCancel,
}) {
  const [form] = Form.useForm();
  const [imageState, setImageState] = useState(createImageState());
  const [slugEdited, setSlugEdited] = useState(false);

  const [createProject, { isLoading: isCreating }] = useCreateProjectMutation();
  const [updateProject, { isLoading: isUpdating }] = useUpdateProjectMutation();

  const isLoading = isCreating || isUpdating;
  const isEditMode = !!project;

  useEffect(() => {
    if (open && project) {
      form.setFieldsValue({
        title: project.title,
        slug: project.slug,
        description: project.description,
        domain: project.domain || '',
        scripts: {
          head: project.scripts?.head || '',
          bodyStart: project.scripts?.bodyStart || '',
          bodyEnd: project.scripts?.bodyEnd || '',
        },
      });

      setImageState(
        createImageState(
          project.image?.url ? getImageUrl(project.image.url) : null,
          IMAGE_STATUS.IDLE
        )
      );
      setSlugEdited(true);
    } else if (open) {
      form.resetFields();
      setImageState(createImageState());
      setSlugEdited(false);
    }
  }, [open, project, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const formData = new FormData();
      formData.append('title', values.title);
      formData.append('slug', values.slug);

      if (values.description?.trim()) {
        formData.append('description', values.description.trim());
      }

      // Domain ekle
      if (values.domain?.trim()) {
        formData.append('domain', values.domain.trim());
      }

      // Scripts'i object olarak hazırla ve JSON string olarak gönder
      const scriptsData = prepareScriptsData(values.scripts);
      if (scriptsData) {
        formData.append('scripts', JSON.stringify(scriptsData));
      }

      if (imageState.status === IMAGE_STATUS.REMOVE) {
        formData.append('removeImage', 'true');
      }

      appendImageToFormData(formData, imageState, 'image');

      console.log('Submitting form data:', {
        title: values.title,
        slug: values.slug,
        domain: values.domain,
        scripts: scriptsData,
      });

      if (isEditMode) {
        await updateProject({ id: project._id, body: formData }).unwrap();
        notify.success('Success', 'Project updated successfully!');
      } else {
        await createProject(formData).unwrap();
        notify.success('Success', 'Project created successfully!');
      }

      handleCancel();
      onSuccess?.();
    } catch (err) {
      console.error('Project form submission error:', err);
      const errorMessage = err?.data?.message || 'Operation failed';
      notify.error('Error', errorMessage);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setImageState(createImageState());
    setSlugEdited(false);
    onCancel?.();
  };

  return (
    <Modal
      title={isEditMode ? 'Edit Project' : 'Create New Project'}
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={700}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        onValuesChange={(changed, all) => {
          if (changed.title !== undefined && !slugEdited) {
            form.setFieldsValue({ slug: slugify(all.title) });
          }
        }}
      >
        <Form.Item
          name="title"
          label="Project Title"
          rules={[{ required: true, message: 'Please enter project title' }]}
        >
          <Input placeholder="My Landing Page" />
        </Form.Item>

        <Form.Item
          name="slug"
          label="Slug"
          rules={[{ required: true, message: 'Please enter slug' }]}
        >
          <Input
            placeholder="my-landing"
            onChange={() => setSlugEdited(true)}
          />
        </Form.Item>

        <Form.Item
          name="domain"
          label="Domain"
          tooltip="Custom domain for this project (e.g., example.com)"
        >
          <Input placeholder="example.com" />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <Input.TextArea placeholder="Short description..." rows={3} />
        </Form.Item>

        <Form.Item label="Thumbnail">
          <ImageUpload value={project?.image?.url} onChange={setImageState} />
        </Form.Item>

        <Collapse ghost className="bg-gray-50 rounded-lg">
          <Panel header="Advanced Settings" key="advanced">
            <div className="space-y-4">
              <Form.Item
                name={['scripts', 'head']}
                label="Head Scripts"
                tooltip="Scripts that will be added to the head section"
              >
                <Input.TextArea
                  rows={3}
                  placeholder='<script>console.log("Head script")</script>'
                />
              </Form.Item>

              <Form.Item
                name={['scripts', 'bodyStart']}
                label="Body Start Scripts"
                tooltip="Scripts that will be added right after body tag"
              >
                <Input.TextArea
                  rows={3}
                  placeholder='<script>console.log("Body start script")</script>'
                />
              </Form.Item>

              <Form.Item
                name={['scripts', 'bodyEnd']}
                label="Body End Scripts"
                tooltip="Scripts that will be added right before closing body tag"
              >
                <Input.TextArea
                  rows={3}
                  placeholder='<script>console.log("Body end script")</script>'
                />
              </Form.Item>
            </div>
          </Panel>
        </Collapse>

        <div className="flex justify-end gap-2 mt-4">
          <Button onClick={handleCancel} disabled={isLoading}>
            Cancel
          </Button>
          <Button type="primary" htmlType="submit" loading={isLoading}>
            {isEditMode ? 'Update' : 'Create'}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}
