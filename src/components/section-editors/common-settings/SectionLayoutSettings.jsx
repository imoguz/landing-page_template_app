'use client';

import {
  Form,
  Switch,
  ColorPicker,
  Select,
  InputNumber,
  Card,
  Row,
  Col,
  Input,
} from 'antd';
import { FONT_FAMILIES, ANIMATION_OPTIONS } from '@/utils/options';
import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';
import BackgroundTypeSettings from '../common-settings/BackgroundColorSettings';

const SectionLayoutSettings = ({ form }) => {
  const textColor = getFormColorValue(form, ['layout', 'textColor'], '#000000');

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
              name={['layout', 'fontFamily']}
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
              name={['layout', 'fontSize']}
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
              name={['layout', 'textColor']}
              label="Text Color"
              tooltip="Default color for section text"
            >
              <ColorPicker
                format="hex"
                value={textColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['layout', 'textColor'],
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
      </Card>

      {/* Background color */}
      <Card
        title="Background"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <BackgroundTypeSettings form={form} basePath={['layout']} />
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
              name={['layout', 'maxWidth']}
              label="Max Width"
              tooltip="Maximum width of section. If not set, defaults to 100%"
            >
              <InputNumber
                min={200}
                max={2000}
                step={50}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="Set max width or empty for 100%"
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name={['layout', 'animationType']}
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
                    <div className="text-xs text-gray-500">
                      {data.description}
                    </div>
                  </div>
                )}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16} className="mb-4">
          <Col span={6}>
            <Form.Item
              name={['layout', 'paddingX']}
              label="Padding Horizontal"
              tooltip="Left and right padding for the container (px)"
            >
              <InputNumber
                min={0}
                max={200}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="16"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['layout', 'paddingY']}
              label="Padding Vertical"
              tooltip="Top and bottom padding for the container (px)"
            >
              <InputNumber
                min={0}
                max={200}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="12"
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={['layout', 'marginTop']}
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
          </Col>

          <Col span={6}>
            <Form.Item
              name={['layout', 'marginBottom']}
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
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default SectionLayoutSettings;
