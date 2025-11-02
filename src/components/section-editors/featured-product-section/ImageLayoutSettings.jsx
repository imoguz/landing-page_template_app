// ImageLayoutSettings.jsx
'use client';

import {
  Card,
  Form,
  Row,
  Col,
  InputNumber,
  ColorPicker,
  Select,
  Switch,
} from 'antd';
import ImageUpload from '@/components/common/ImageUpload';
import { normalizeColor } from '@/utils/helpers';

const ImageLayoutSettings = ({
  form,
  imageStates,
  onImageChange,
  onImageRemove,
}) => {
  const getColorValue = (path, defaultValue = '#ffffff') => {
    try {
      const colorValue = form.getFieldValue(path);
      return normalizeColor(colorValue || defaultValue);
    } catch (error) {
      return normalizeColor(defaultValue);
    }
  };

  const updateFormValue = (path, value) => {
    try {
      const paths = Array.isArray(path) ? path : [path];

      if (paths.length === 1) {
        form.setFieldsValue({ [paths[0]]: value });
      } else if (paths.length === 2) {
        const currentValue = form.getFieldValue(paths[0]) || {};
        form.setFieldsValue({
          [paths[0]]: { ...currentValue, [paths[1]]: value },
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  const borderColor = getColorValue(
    ['imageLayout', 'imageBorderColor'],
    '#ffffff'
  );

  const imageShadowOptions = [
    { value: 'none', label: 'None' },
    { value: 'sm', label: 'Small' },
    { value: 'md', label: 'Medium' },
    { value: 'lg', label: 'Large' },
    { value: 'xl', label: 'Extra Large' },
  ];

  const imageSizeOptions = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ];

  return (
    <div className="space-y-5">
      {/* Main Image */}
      <Card
        title="Main Image"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Form.Item
            name={['imageLayout', 'mainImageSize']}
            label="Main Image Size"
            tooltip="Size of the main product image"
          >
            <Select
              options={imageSizeOptions}
              placeholder="Select image size"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>

          <div className="border rounded-lg p-4 bg-gray-50">
            <ImageUpload
              value={
                form.getFieldValue(['imageLayout', 'mainImage'])?.url ||
                form.getFieldValue(['imageLayout', 'mainImage'])
              }
              onChange={(imageState) => onImageChange('mainImage', imageState)}
              label="Main Product Image"
              tooltip="Primary product image displayed prominently"
            />
          </div>
        </div>
      </Card>

      {/* Floating Images */}
      <Card
        title="Floating Images"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Form.Item
            name={['imageLayout', 'floatingImages']}
            label="Show Floating Images"
            valuePropName="checked"
            tooltip="Toggle to show or hide floating decorative images"
            className="mb-0"
          >
            <Switch size="default" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <div className="border rounded-lg p-4 bg-gray-50">
                <ImageUpload
                  value={
                    form.getFieldValue(['imageLayout', 'topLeftImage'])?.url ||
                    form.getFieldValue(['imageLayout', 'topLeftImage'])
                  }
                  onChange={(imageState) =>
                    onImageChange('topLeftImage', imageState)
                  }
                  label="Top Left Image"
                  tooltip="Small floating image in top left corner"
                />
              </div>
            </Col>

            <Col span={12}>
              <div className="border rounded-lg p-4 bg-gray-50">
                <ImageUpload
                  value={
                    form.getFieldValue(['imageLayout', 'bottomRightImage'])
                      ?.url ||
                    form.getFieldValue(['imageLayout', 'bottomRightImage'])
                  }
                  onChange={(imageState) =>
                    onImageChange('bottomRightImage', imageState)
                  }
                  label="Bottom Right Image"
                  tooltip="Small floating image in bottom right corner"
                />
              </div>
            </Col>
          </Row>
        </div>
      </Card>

      {/* Image Styling */}
      <Card
        title="Image Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['imageLayout', 'imageBorderRadius']}
              label="Border Radius"
              tooltip="Image corner rounding (px)"
            >
              <InputNumber
                min={0}
                max={48}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="16"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['imageLayout', 'imageBorderColor']}
              label="Border Color"
              tooltip="Image border color"
            >
              <ColorPicker
                format="hex"
                value={borderColor}
                onChange={(color) =>
                  updateFormValue(
                    ['imageLayout', 'imageBorderColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['imageLayout', 'imageShadow']}
              label="Shadow Style"
              tooltip="Image shadow intensity"
            >
              <Select
                options={imageShadowOptions}
                placeholder="Select shadow style"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ImageLayoutSettings;
