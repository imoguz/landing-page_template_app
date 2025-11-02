// components/common/ButtonSettings.jsx
'use client';

import {
  Card,
  Form,
  Input,
  Row,
  Col,
  ColorPicker,
  Select,
  Switch,
  Divider,
} from 'antd';
import { normalizeColor } from '@/utils/helpers';
import { BUTTON_ICONS } from '@/utils/options';
import BackgroundColorSettings from './BackgroundColorSettings';

const ButtonSettings = ({
  form,
  basePath = [],
  buttonName = 'Button',
  showIconSettings = true,
  showLinkSettings = true,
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
      } else if (paths.length === 3) {
        const parentValue = form.getFieldValue(paths[0]) || {};
        const childValue = parentValue[paths[1]] || {};

        form.setFieldsValue({
          [paths[0]]: {
            ...parentValue,
            [paths[1]]: { ...childValue, [paths[2]]: value },
          },
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  const textColorPath = [...basePath, 'textColor'];
  const textColor = getColorValue(textColorPath, '#ffffff');

  return (
    <Card
      title={`${buttonName} Settings`}
      size="small"
      className="shadow-sm border-gray-200"
    >
      <div className="space-y-4">
        {/* Basic Settings */}
        <Row gutter={16}>
          <Col span={showLinkSettings ? 12 : 24}>
            <Form.Item
              name={[...basePath, 'text']}
              label="Button Text"
              tooltip="Text displayed on the button"
              rules={[{ required: true, message: 'Button text is required' }]}
            >
              <Input placeholder={`${buttonName} text...`} size="large" />
            </Form.Item>
          </Col>

          {showLinkSettings && (
            <Col span={12}>
              <Form.Item
                name={[...basePath, 'link']}
                label="Button Link"
                tooltip="URL or anchor link for the button"
              >
                <Input placeholder="#section or https://..." size="large" />
              </Form.Item>
            </Col>
          )}
        </Row>

        <Divider className="my-4" />

        {/* Background Settings */}
        <div className="mb-4">
          <h4 className="font-medium text-gray-700 mb-3">Background Style</h4>
          <BackgroundColorSettings
            form={form}
            basePath={basePath}
            defaultType="gradient"
            defaultColor="#003262"
            defaultGradientTo="#004898"
            colorLabel="Start Color"
            startColorLabel="Gradient Start"
            endColorLabel="Gradient End"
          />
        </div>

        <Divider className="my-4" />

        {/* Text Color */}
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name={textColorPath}
              label="Text Color"
              tooltip="Color of the button text"
            >
              <ColorPicker
                format="hex"
                value={textColor}
                onChange={(color) =>
                  updateFormValue(textColorPath, color.toHexString())
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Icon Settings */}
        {showIconSettings && (
          <>
            <Divider className="my-4" />

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name={[...basePath, 'showIcon']}
                  label="Show Icon"
                  valuePropName="checked"
                  tooltip="Display an icon on the button"
                  className="mb-0"
                >
                  <Switch />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  name={[...basePath, 'icon']}
                  label="Icon Type"
                  tooltip="Select the icon to display"
                >
                  <Select
                    options={BUTTON_ICONS}
                    placeholder="Select icon"
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>
          </>
        )}

        {/* Additional Styling Options */}
        <Divider className="my-4" />

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={[...basePath, 'borderRadius']}
              label="Border Radius"
              tooltip="Button corner rounding"
            >
              <Select
                options={[
                  { label: 'None', value: 0 },
                  { label: 'Small', value: 4 },
                  { label: 'Medium', value: 8 },
                  { label: 'Large', value: 12 },
                  { label: 'Full', value: 999 },
                ]}
                placeholder="Select border radius"
                size="large"
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name={[...basePath, 'size']}
              label="Button Size"
              tooltip="Size of the button"
            >
              <Select
                options={[
                  { label: 'Small', value: 'small' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'Large', value: 'large' },
                ]}
                placeholder="Select size"
                size="large"
                defaultValue="medium"
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Shadow & Effects */}
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={[...basePath, 'shadow']}
              label="Shadow"
              tooltip="Button shadow effect"
            >
              <Select
                options={[
                  { label: 'None', value: 'none' },
                  { label: 'Small', value: 'sm' },
                  { label: 'Medium', value: 'md' },
                  { label: 'Large', value: 'lg' },
                ]}
                placeholder="Select shadow"
                size="large"
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name={[...basePath, 'animation']}
              label="Hover Animation"
              tooltip="Animation on hover"
            >
              <Select
                options={[
                  { label: 'None', value: 'none' },
                  { label: 'Scale Up', value: 'scale' },
                  { label: 'Slide Right', value: 'slide' },
                  { label: 'Bounce', value: 'bounce' },
                ]}
                placeholder="Select animation"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>
      </div>
    </Card>
  );
};

export default ButtonSettings;
