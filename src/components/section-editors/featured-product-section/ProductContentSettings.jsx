// ProductContentSettings.jsx
'use client';

import {
  Card,
  Form,
  Input,
  ColorPicker,
  InputNumber,
  Row,
  Col,
  Select,
} from 'antd';
import { normalizeColor } from '@/utils/helpers';
import { FONT_WEIGHTS } from '@/utils/options';

const { TextArea } = Input;

const ProductContentSettings = ({ form }) => {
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
      } else if (paths.length === 3) {
        const parentValue = form.getFieldValue(paths[0]) || {};
        const childValue = parentValue[paths[1]] || {};

        form.setFieldsValue({
          [paths[0]]: {
            ...parentValue,
            [paths[1]]: {
              ...childValue,
              [paths[2]]: value,
            },
          },
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  // Color values
  const eyebrowColor = getColorValue(
    ['productContent', 'eyebrow', 'color'],
    '#1A5A96'
  );
  const titleColor = getColorValue(
    ['productContent', 'title', 'color'],
    '#082680'
  );

  return (
    <div className="space-y-5">
      {/* Eyebrow Text */}
      <Card
        title="Eyebrow Text"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Form.Item
            name={['productContent', 'eyebrow', 'text']}
            label="Eyebrow Text"
            tooltip="Small text above the main product title"
          >
            <Input
              placeholder="✨ Your Favorite Turkish Brands"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name={['productContent', 'eyebrow', 'fontSize']}
                label="Font Size"
                tooltip="Eyebrow text font size (px)"
              >
                <InputNumber
                  min={12}
                  max={24}
                  step={1}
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
                name={['productContent', 'eyebrow', 'fontWeight']}
                label="Font Weight"
                tooltip="Eyebrow text font weight"
              >
                <Select
                  options={FONT_WEIGHTS}
                  placeholder="Select weight"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                name={['productContent', 'eyebrow', 'color']}
                label="Text Color"
                tooltip="Eyebrow text color"
              >
                <ColorPicker
                  format="hex"
                  value={eyebrowColor}
                  onChange={(color) =>
                    updateFormValue(
                      ['productContent', 'eyebrow', 'color'],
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
          </Row>
        </div>
      </Card>

      {/* Main Title */}
      <Card
        title="Main Title"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Form.Item
            name={['productContent', 'title', 'text']}
            label="Main Title"
            tooltip="Primary product title"
          >
            <Input
              placeholder="Houston's Top Private School – Enroll Now!"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name={['productContent', 'title', 'fontSize']}
                label="Font Size"
                tooltip="Title font size (px)"
              >
                <InputNumber
                  min={20}
                  max={48}
                  step={1}
                  style={{ width: '100%' }}
                  size="large"
                  className="rounded-lg"
                  addonAfter="px"
                  placeholder="28"
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                name={['productContent', 'title', 'fontWeight']}
                label="Font Weight"
                tooltip="Title font weight"
              >
                <Select
                  options={FONT_WEIGHTS}
                  placeholder="Select weight"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                name={['productContent', 'title', 'color']}
                label="Text Color"
                tooltip="Title text color"
              >
                <ColorPicker
                  format="hex"
                  value={titleColor}
                  onChange={(color) =>
                    updateFormValue(
                      ['productContent', 'title', 'color'],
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
          </Row>
        </div>
      </Card>

      {/* Description */}
      <Card
        title="Description"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['productContent', 'description']}
          label="Description"
          tooltip="Main product description"
        >
          <TextArea
            rows={4}
            placeholder="At HLA, we combine academic excellence, leadership development, and state-of-the-art facilities to create an exceptional learning environment..."
            size="large"
            className="rounded-lg"
          />
        </Form.Item>
      </Card>

      {/* Highlight Text */}
      <Card
        title="Highlight Text"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['productContent', 'highlightText']}
          label="Highlight Text"
          tooltip="Text to highlight with bold formatting"
        >
          <TextArea
            rows={2}
            placeholder="advanced and gifted students"
            size="large"
            className="rounded-lg"
          />
        </Form.Item>
      </Card>

      {/* Callout Text */}
      <Card
        title="Callout Text"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['productContent', 'calloutText']}
          label="Callout Text"
          tooltip="Special announcement or callout text"
        >
          <TextArea
            rows={3}
            placeholder="📢 Enrollment for 2025-2026 is Now Open! Secure early enrollment for better tuition rates and a guaranteed spot before spaces fill up!"
            size="large"
            className="rounded-lg"
          />
        </Form.Item>
      </Card>
    </div>
  );
};

export default ProductContentSettings;
