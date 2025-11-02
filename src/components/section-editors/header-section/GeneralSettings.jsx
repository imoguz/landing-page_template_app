'use client';

import {
  Form,
  Switch,
  ColorPicker,
  Card,
  Row,
  Col,
  Select,
  InputNumber,
  Input,
} from 'antd';
import { normalizeColor } from '@/utils/helpers';
import {
  FONT_FAMILIES,
  SPACING_OPTIONS,
  ANIMATION_OPTIONS,
} from '@/utils/options';
import BackgroundColorSettings from '../common-settings/BackgroundColorSettings';

const GeneralSettings = ({ form }) => {
  const getColorValue = (fieldName, defaultValue = '#ffffff') => {
    try {
      const colorValue = form.getFieldValue(fieldName);
      return normalizeColor(colorValue || defaultValue);
    } catch (error) {
      return normalizeColor(defaultValue);
    }
  };

  const textColor = getColorValue('textColor', '#000000');

  return (
    <div className="space-y-5">
      {/* Section Title & Visibility */}
      <Card
        title="Section Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={32}>
          <Col span={12}>
            <Form.Item
              name="title"
              label="Section Title"
              tooltip="Internal title for this section"
              className="mb-0"
            >
              <Input
                placeholder="Enter section title"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="isActive"
              label="Section Visibility"
              valuePropName="checked"
              tooltip="Toggle to show or hide this section on your landing page."
              className="pb-1 mb-0 h-full flex items-end"
              layout="horizontal"
            >
              <Switch size="default" />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Typography */}
      <Card
        title="Typography"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="fontFamily"
              label="Font Family"
              tooltip="Default font family for section text"
            >
              <Select
                options={FONT_FAMILIES}
                placeholder="Select font family"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="fontSize"
              label="Font Size"
              tooltip="Default font size for section text"
            >
              <InputNumber
                min={8}
                max={96}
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
              name="textColor"
              label="Text Color"
              tooltip="Default color for section text"
            >
              <ColorPicker
                format="hex"
                value={textColor}
                onChange={(color) =>
                  form.setFieldsValue({ textColor: color.toHexString() })
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Background colors */}
      <Card
        title="Background"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <BackgroundColorSettings form={form} basePath={[]} />
      </Card>

      {/* Layout & Spacing */}
      <Card
        title="Layout & Spacing"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="maxWidth"
              label="Max Width"
              tooltip="Maximum width of section. If not set, defaults to 100%"
            >
              <InputNumber
                min={800}
                max={2000}
                step={50}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="Set max width or leave empty for 100%"
              />
            </Form.Item>
          </Col>
        </Row>

        <div className="space-y-4">
          <h4 className="font-medium text-gray-700">Padding</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Form.Item
              name="paddingTop"
              label="Padding Top"
              tooltip="Inner spacing top"
              className="mb-0"
            >
              <InputNumber
                min={SPACING_OPTIONS.paddingTop.min}
                max={SPACING_OPTIONS.paddingTop.max}
                step={SPACING_OPTIONS.paddingTop.step}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
              />
            </Form.Item>

            <Form.Item
              name="paddingBottom"
              label="Padding Bottom"
              tooltip="Inner spacing bottom"
              className="mb-0"
            >
              <InputNumber
                min={SPACING_OPTIONS.paddingBottom.min}
                max={SPACING_OPTIONS.paddingBottom.max}
                step={SPACING_OPTIONS.paddingBottom.step}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
              />
            </Form.Item>

            <Form.Item
              name="paddingLeft"
              label="Padding Left"
              tooltip="Inner spacing left"
              className="mb-0"
            >
              <InputNumber
                min={SPACING_OPTIONS.paddingLeft.min}
                max={SPACING_OPTIONS.paddingLeft.max}
                step={SPACING_OPTIONS.paddingLeft.step}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
              />
            </Form.Item>

            <Form.Item
              name="paddingRight"
              label="Padding Right"
              tooltip="Inner spacing right"
              className="mb-0"
            >
              <InputNumber
                min={SPACING_OPTIONS.paddingRight.min}
                max={SPACING_OPTIONS.paddingRight.max}
                step={SPACING_OPTIONS.paddingRight.step}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
              />
            </Form.Item>
          </div>
        </div>

        <div className="space-y-4 mt-6">
          <h4 className="font-medium text-gray-700">Margin</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
            <Form.Item
              name="marginTop"
              label="Margin Top"
              tooltip="Outer spacing top"
              className="mb-0"
            >
              <InputNumber
                min={0}
                max={100}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
              />
            </Form.Item>

            <Form.Item
              name="marginBottom"
              label="Margin Bottom"
              tooltip="Outer spacing bottom"
              className="mb-0"
            >
              <InputNumber
                min={0}
                max={100}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
              />
            </Form.Item>
          </div>
        </div>
      </Card>

      {/* Animation Card */}
      <Card
        title="Animation"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name="animationType"
          label="Animation Style"
          tooltip="How elements appear on the page"
          className="mb-0"
        >
          <Select
            options={ANIMATION_OPTIONS}
            placeholder="Select animation type"
            size="large"
            className="rounded-lg"
            optionRender={({ data }) => (
              <div className="py-1">
                <div className="font-medium">{data.label}</div>
                <div className="text-xs text-gray-500">{data.description}</div>
              </div>
            )}
          />
        </Form.Item>
      </Card>
    </div>
  );
};

export default GeneralSettings;
