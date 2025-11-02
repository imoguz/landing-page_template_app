// ButtonsSettings.jsx
'use client';

import { Card, Form, Input, ColorPicker, Row, Col, Switch } from 'antd';
import { normalizeColor } from '@/utils/helpers';
import BackgroundColorSettings from '../common/BackgroundColorSettings';

const ButtonsSettings = ({ form }) => {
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

      if (paths.length === 3) {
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

  const primaryTextColor = getColorValue(
    ['buttons', 'primaryButton', 'textColor'],
    '#ffffff'
  );
  const secondaryTextColor = getColorValue(
    ['buttons', 'secondaryButton', 'textColor'],
    '#ffffff'
  );

  return (
    <div className="space-y-5">
      {/* Primary Button */}
      <Card
        title="Primary Button"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name={['buttons', 'primaryButton', 'text']}
                label="Button Text"
                tooltip="Text displayed on the primary button"
              >
                <Input
                  placeholder="Get a Free Quote"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name={['buttons', 'primaryButton', 'url']}
                label="Button URL"
                tooltip="Link or anchor for the button"
              >
                <Input
                  placeholder="#contact"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name={['buttons', 'primaryButton', 'showIcon']}
            label="Show Icon"
            valuePropName="checked"
            tooltip="Toggle to show or hide button icon"
            className="mb-0"
          >
            <Switch size="default" />
          </Form.Item>

          <BackgroundColorSettings
            form={form}
            basePath={['buttons', 'primaryButton']}
            defaultType="gradient"
            defaultColor="#003262"
            defaultGradientTo="#004898"
            colorLabel="Button Color"
            startColorLabel="Gradient Start"
            endColorLabel="Gradient End"
          />

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name={['buttons', 'primaryButton', 'textColor']}
                label="Text Color"
                tooltip="Button text color"
              >
                <ColorPicker
                  format="hex"
                  value={primaryTextColor}
                  onChange={(color) =>
                    updateFormValue(
                      ['buttons', 'primaryButton', 'textColor'],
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

      {/* Secondary Button */}
      <Card
        title="Secondary Button"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name={['buttons', 'secondaryButton', 'text']}
                label="Button Text"
                tooltip="Text displayed on the secondary button"
              >
                <Input
                  placeholder="Call Us Now"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name={['buttons', 'secondaryButton', 'url']}
                label="Button URL"
                tooltip="Link or anchor for the button"
              >
                <Input
                  placeholder="tel:+16788456864"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name={['buttons', 'secondaryButton', 'showIcon']}
            label="Show Icon"
            valuePropName="checked"
            tooltip="Toggle to show or hide button icon"
            className="mb-0"
          >
            <Switch size="default" />
          </Form.Item>

          <BackgroundColorSettings
            form={form}
            basePath={['buttons', 'secondaryButton']}
            defaultType="gradient"
            defaultColor="#00a321"
            defaultGradientTo="#00c853"
            colorLabel="Button Color"
            startColorLabel="Gradient Start"
            endColorLabel="Gradient End"
          />

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name={['buttons', 'secondaryButton', 'textColor']}
                label="Text Color"
                tooltip="Button text color"
              >
                <ColorPicker
                  format="hex"
                  value={secondaryTextColor}
                  onChange={(color) =>
                    updateFormValue(
                      ['buttons', 'secondaryButton', 'textColor'],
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
    </div>
  );
};

export default ButtonsSettings;
