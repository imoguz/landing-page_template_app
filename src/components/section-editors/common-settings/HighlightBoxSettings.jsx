'use client';

import {
  Card,
  Form,
  Input,
  Switch,
  ColorPicker,
  InputNumber,
  Row,
  Col,
  Select,
} from 'antd';
import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';
import { ALIGNMENT, ANIMATION_OPTIONS, FONT_WEIGHTS } from '@/utils/options';
import { BOX_SHADOW_OPTIONS } from '@/utils/helpers/getBoxShadow';

const { TextArea } = Input;

const HighlightBoxSettings = ({ form }) => {
  // Color values
  const layoutBackgroundColor = getFormColorValue(
    form,
    ['highlightBox', 'layout', 'backgroundColor'],
    '#ffffff'
  );

  const layoutBorderColor = getFormColorValue(
    form,
    ['highlightBox', 'layout', 'borderColor'],
    '#f5f5f5'
  );

  const mainTextColor = getFormColorValue(
    form,
    ['highlightBox', 'mainText', 'color'],
    '#023047'
  );

  const calloutTextColor = getFormColorValue(
    form,
    ['highlightBox', 'calloutText', 'color'],
    '#023047'
  );

  const calloutTextBgColor = getFormColorValue(
    form,
    ['highlightBox', 'calloutText', 'backgroundColor'],
    '#FACC15'
  );

  const calloutTextBorderColor = getFormColorValue(
    form,
    ['highlightBox', 'calloutText', 'borderColor'],
    '#FEFCE8'
  );

  return (
    <div className="space-y-5">
      {/* Highlight Box Visibility */}
      <Form.Item
        name={['highlightBox', 'showHighlight']}
        label="Highlight Box Visibility"
        valuePropName="checked"
        tooltip="Toggle to show or hide highlight box for this section."
        className="mb-0"
        layout="horizontal"
        colon
      >
        <Switch size="default" />
      </Form.Item>

      {/* Main Text Settings */}
      <Card
        title="Main Text"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Form.Item
            name={['highlightBox', 'mainText', 'text']}
            label="Main Text Content"
            tooltip="Primary highlight text"
          >
            <TextArea
              rows={4}
              placeholder="Main highlight text content..."
              size="large"
              className="rounded-lg"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name={['highlightBox', 'mainText', 'fontSize']}
                label="Font Size"
                tooltip="Main text font size (px)"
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
                name={['highlightBox', 'mainText', 'fontWeight']}
                label="Font Weight"
                tooltip="Main text font weight"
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
                name={['highlightBox', 'mainText', 'color']}
                label="Text Color"
                tooltip="Main text color"
              >
                <ColorPicker
                  format="hex"
                  value={mainTextColor}
                  onChange={(color) =>
                    updateFormColorValue(
                      form,
                      ['highlightBox', 'mainText', 'color'],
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
                name={['highlightBox', 'mainText', 'maxWidth']}
                label="Max Width"
                tooltip="Maximum width of main text. If not set, defaults to 100%"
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
                name={['highlightBox', 'mainText', 'alignment']}
                label="Alignment"
                tooltip="Main text alignment"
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
                name={['highlightBox', 'mainText', 'marginBottom']}
                label="Margin Bottom"
                tooltip="Bottom margin (px)"
              >
                <InputNumber
                  min={0}
                  max={100}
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
        </div>
      </Card>

      {/* Callout Text Settings */}
      <Card
        title="Callout Text"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-4">
          <Form.Item
            name={['highlightBox', 'calloutText', 'text']}
            label="Callout Text Content"
            tooltip="Special announcement or callout text"
          >
            <TextArea
              rows={3}
              placeholder="📢 Special announcement or callout..."
              size="large"
              className="rounded-lg"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={6}>
              <Form.Item
                name={['highlightBox', 'calloutText', 'fontSize']}
                label="Font Size"
                tooltip="Callout text font size (px)"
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

            <Col span={6}>
              <Form.Item
                name={['highlightBox', 'calloutText', 'fontWeight']}
                label="Font Weight"
                tooltip="Callout text font weight"
              >
                <Select
                  options={FONT_WEIGHTS}
                  placeholder="Select weight"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item
                name={['highlightBox', 'calloutText', 'color']}
                label="Text Color"
                tooltip="Callout text color"
              >
                <ColorPicker
                  format="hex"
                  value={calloutTextColor}
                  onChange={(color) =>
                    updateFormColorValue(
                      form,
                      ['highlightBox', 'calloutText', 'color'],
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

            <Col span={6}>
              <Form.Item
                name={['highlightBox', 'calloutText', 'backgroundColor']}
                label="Background Color"
                tooltip="Callout text background color"
              >
                <ColorPicker
                  format="hex"
                  value={calloutTextBgColor}
                  onChange={(color) =>
                    updateFormColorValue(
                      form,
                      ['highlightBox', 'calloutText', 'backgroundColor'],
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
                name={['highlightBox', 'calloutText', 'alignment']}
                label="Alignment"
                tooltip="Callout text alignment"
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
                name={['highlightBox', 'calloutText', 'borderRadius']}
                label="Border Radius"
                tooltip="Callout text corner rounding (px)"
              >
                <InputNumber
                  min={0}
                  max={100}
                  step={2}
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
                name={['highlightBox', 'calloutText', 'borderLeftWidth']}
                label="Border Left Width"
                tooltip="Container border left width in pixels"
              >
                <InputNumber
                  min={0}
                  max={100}
                  step={1}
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
                name={['highlightBox', 'calloutText', 'borderColor']}
                label="Border Left Color"
                tooltip="Border left color for calloutText container"
              >
                <ColorPicker
                  format="hex"
                  value={calloutTextBorderColor}
                  onChange={(color) =>
                    updateFormColorValue(
                      form,
                      ['highlightBox', 'calloutText', 'borderColor'],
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
                name={['highlightBox', 'calloutText', 'maxWidth']}
                label="Max Width"
                tooltip="Maximum width of callout text"
              >
                <InputNumber
                  min={200}
                  max={2000}
                  step={50}
                  style={{ width: '100%' }}
                  size="large"
                  className="rounded-lg"
                  addonAfter="px"
                  placeholder="Auto"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name={['highlightBox', 'calloutText', 'paddingX']}
                label="Padding Horizontal"
                tooltip="Left and right padding (px)"
              >
                <InputNumber
                  min={0}
                  max={100}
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
                name={['highlightBox', 'calloutText', 'paddingY']}
                label="Padding Vertical"
                tooltip="Top and bottom padding (px)"
              >
                <InputNumber
                  min={0}
                  max={100}
                  step={2}
                  style={{ width: '100%' }}
                  size="large"
                  className="rounded-lg"
                  addonAfter="px"
                  placeholder="12"
                />
              </Form.Item>
            </Col>
          </Row>
        </div>
      </Card>

      {/* Container Layout & Spacing */}
      <Card
        title="Container Layout & Spacing"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['highlightBox', 'layout', 'maxWidth']}
              label="Container Max Width"
              tooltip="Maximum width of the highlight container. If not set, defaults to 100%"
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
              name={['highlightBox', 'layout', 'boxShadow']}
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
              name={['highlightBox', 'layout', 'alignment']}
              label="Content Alignment"
              tooltip="Overall content alignment within the highlight container"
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
              name={['highlightBox', 'layout', 'backgroundColor']}
              label="Background Color"
              tooltip="Background color for highlight container"
            >
              <ColorPicker
                format="hex"
                value={layoutBackgroundColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['highlightBox', 'layout', 'backgroundColor'],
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
              name={['highlightBox', 'layout', 'animationType']}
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
          <Col span={6}>
            <Form.Item
              name={['highlightBox', 'layout', 'borderWidth']}
              label="Border Width"
              tooltip="Container border width in pixels"
            >
              <InputNumber
                min={0}
                max={100}
                step={1}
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
              name={['highlightBox', 'layout', 'borderRadius']}
              label="Border Radius"
              tooltip="Highlight container corner rounding (px)"
            >
              <InputNumber
                min={0}
                max={100}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="8"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['highlightBox', 'layout', 'borderColor']}
              label="Border Color"
              tooltip="Border color for highlight container"
            >
              <ColorPicker
                format="hex"
                value={layoutBorderColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['highlightBox', 'layout', 'borderColor'],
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
              name={['highlightBox', 'layout', 'paddingX']}
              label="Padding Horizontal"
              tooltip="Left and right padding for highlight container (px)"
            >
              <InputNumber
                min={0}
                max={100}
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
              name={['highlightBox', 'layout', 'paddingY']}
              label="Padding Vertical"
              tooltip="Top and bottom padding for highlight container (px)"
            >
              <InputNumber
                min={0}
                max={100}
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
              name={['highlightBox', 'layout', 'marginTop']}
              label="Margin Top"
              tooltip="Top margin for highlight container (px)"
            >
              <InputNumber
                min={0}
                max={100}
                step={2}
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
              name={['highlightBox', 'layout', 'marginBottom']}
              label="Margin Bottom"
              tooltip="Bottom margin for highlight container (px)"
            >
              <InputNumber
                min={0}
                max={100}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="20"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default HighlightBoxSettings;
