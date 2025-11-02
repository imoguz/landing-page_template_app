'use client';

import {
  Form,
  Input,
  ColorPicker,
  Select,
  Card,
  Row,
  Col,
  InputNumber,
} from 'antd';
import { ALIGNMENT, FONT_WEIGHTS, HTML_ELEMENTS } from '@/utils/options';
import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';
import { BOX_SHADOW_OPTIONS } from '@/utils/helpers/getBoxShadow';

const HeaderElementSettings = ({
  form,
  title,
  fieldName,
  showHtmlElement = false,
}) => {
  const color = getFormColorValue(form, ['header', fieldName, 'color']);

  return (
    <Card title={title} size="small" className="shadow-sm border-gray-200">
      <Form.Item
        name={['header', fieldName, 'text']}
        label={`${title} Text`}
        tooltip={`${title} text. This element will not render if text is empty.`}
      >
        <Input placeholder="Enter text" size="large" className="rounded-lg" />
      </Form.Item>

      <Row gutter={16}>
        {/* HTML element for main title*/}
        {showHtmlElement && (
          <Col span={6}>
            <Form.Item
              name={['header', fieldName, 'htmlElement']}
              label="HTML Element"
              tooltip="Select the HTML heading element for semantic structure"
            >
              <Select
                options={HTML_ELEMENTS}
                placeholder="Select element"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        )}

        <Col span={showHtmlElement ? 6 : 8}>
          <Form.Item
            name={['header', fieldName, 'fontSize']}
            label="Font Size"
            tooltip="Font size in pixels"
          >
            <InputNumber
              min={8}
              max={96}
              step={1}
              style={{ width: '100%' }}
              size="large"
              className="rounded-lg"
              addonAfter="px"
              placeholder="Font size"
            />
          </Form.Item>
        </Col>

        <Col span={showHtmlElement ? 6 : 8}>
          <Form.Item
            name={['header', fieldName, 'fontWeight']}
            label="Font Weight"
            tooltip="Font weight"
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>

        <Col span={showHtmlElement ? 6 : 8}>
          <Form.Item
            name={['header', fieldName, 'color']}
            label="Text Color"
            tooltip="Text color"
          >
            <ColorPicker
              format="hex"
              value={color}
              onChange={(color) =>
                updateFormColorValue(
                  form,
                  ['header', fieldName, 'color'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name={['header', fieldName, 'maxWidth']}
            label="Max Width"
            tooltip="Maximum width of title. If not set, defaults to 100%"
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

        <Col span={8}>
          <Form.Item
            name={['header', fieldName, 'alignment']}
            label="Alignment"
            tooltip="Text alignment"
          >
            <Select
              options={ALIGNMENT}
              placeholder="Select alignment"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            name={['header', fieldName, 'marginBottom']}
            label="Margin Bottom"
            tooltip="Bottom margin in pixels"
          >
            <InputNumber
              min={0}
              max={200}
              step={2}
              style={{ width: '100%' }}
              size="large"
              className="rounded-lg"
              addonAfter="px"
              placeholder="0"
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

const SectionHeaderSettings = ({ form }) => {
  const backgroundColor = getFormColorValue(
    form,
    ['header', 'layout', 'backgroundColor'],
    '#ffffff'
  );
  const borderColor = getFormColorValue(
    form,
    ['header', 'layout', 'borderColor'],
    '#fafafa'
  );

  return (
    <div className="space-y-6">
      <HeaderElementSettings
        form={form}
        title="Eyebrow"
        fieldName="eyebrow"
        textPlaceholder="Small text above the main title"
      />

      <HeaderElementSettings
        form={form}
        title="Main Title"
        fieldName="title"
        showHtmlElement
        textPlaceholder="Primary heading for the section"
      />

      <HeaderElementSettings
        form={form}
        title="Subtitle"
        fieldName="subtitle"
        textPlaceholder="Subtitle below the main title"
      />

      <Card
        title="Container Layout & Spacing"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['header', 'layout', 'maxWidth']}
              label="Container Max Width"
              tooltip="Maximum width of the header container. If not set, defaults to 100%"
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

          <Col span={6}>
            <Form.Item
              name={['header', 'layout', 'boxShadow']}
              label="Box Shadow"
              tooltip="Container box-shadow effect"
            >
              <Select
                options={BOX_SHADOW_OPTIONS}
                placeholder="Select box-shadow"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['header', 'layout', 'alignment']}
              label="Content Alignment"
              tooltip="Overall content alignment within the header container"
            >
              <Select
                options={ALIGNMENT}
                placeholder="Select alignment"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['header', 'layout', 'backgroundColor']}
              label="Background Color"
              tooltip="Background color for section header container"
            >
              <ColorPicker
                format="hex"
                value={backgroundColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['header', 'layout', 'backgroundColor'],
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

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['header', 'layout', 'borderWidth']}
              label="Border Width"
              tooltip="Container border width in pixels"
            >
              <InputNumber
                min={0}
                max={24}
                step={1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="0"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['header', 'layout', 'borderRadius']}
              label="Border Radius"
              tooltip="Header container corner rounding (px)"
            >
              <InputNumber
                min={0}
                max={24}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="8"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['header', 'layout', 'borderColor']}
              label="Border Color"
              tooltip="Border color for section header container"
            >
              <ColorPicker
                format="hex"
                value={borderColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['header', 'layout', 'borderColor'],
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
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['header', 'layout', 'paddingX']}
              label="Padding Horizontal"
              tooltip="Left and right padding for header container (px)"
            >
              <InputNumber
                min={0}
                max={48}
                step={4}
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
              name={['header', 'layout', 'paddingY']}
              label="Padding Vertical"
              tooltip="Top and bottom padding for header container (px)"
            >
              <InputNumber
                min={0}
                max={48}
                step={4}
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
              name={['header', 'layout', 'marginTop']}
              label="Margin Top"
              tooltip="Top margin for header container (px)"
            >
              <InputNumber
                min={0}
                max={48}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="0"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['header', 'layout', 'marginBottom']}
              label="Margin Bottom"
              tooltip="Bottom margin for header container (px)"
            >
              <InputNumber
                min={0}
                max={48}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="0"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default SectionHeaderSettings;
