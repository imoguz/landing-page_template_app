'use client';

import {
  Card,
  Form,
  Input,
  Button,
  ColorPicker,
  InputNumber,
  Row,
  Col,
  Select,
  Switch,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { normalizeColor } from '@/utils/helpers';
import {
  ALIGNMENT,
  FONT_WEIGHTS,
  BUTTON_TYPES,
  BUTTON_ICONS,
} from '@/utils/options';

const { TextArea } = Input;

const CTASettings = ({ form }) => {
  const getColorValue = (path, defaultValue = '#ffffff') => {
    try {
      const colorValue = form.getFieldValue(path);
      return normalizeColor(colorValue || defaultValue);
    } catch (error) {
      return normalizeColor(defaultValue);
    }
  };

  return (
    <div className="space-y-5">
      {/* Content Text Settings */}
      <Card
        title="Content Text"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['content', 'text']}
          label="CTA Text"
          tooltip="Main call-to-action text"
        >
          <TextArea
            rows={3}
            placeholder="Enter your call-to-action text..."
            size="large"
            className="rounded-lg"
          />
        </Form.Item>

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['content', 'fontSize']}
              label="Font Size"
              tooltip="Text font size (px)"
            >
              <InputNumber
                min={12}
                max={32}
                step={1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="18"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['content', 'fontWeight']}
              label="Font Weight"
              tooltip="Text font weight"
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
              name={['content', 'alignment']}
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

          <Col span={6}>
            <Form.Item
              name={['content', 'textColor']}
              label="Text Color"
              tooltip="Text color"
            >
              <ColorPicker
                format="hex"
                value={getColorValue(['content', 'textColor'], '#ffffff')}
                onChange={(color) =>
                  form.setFieldsValue({
                    content: {
                      ...form.getFieldValue('content'),
                      textColor: color.toHexString(),
                    },
                  })
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name={['content', 'maxWidth']}
          label="Max Width"
          tooltip="Maximum width of content text"
        >
          <InputNumber
            min={100}
            max={1200}
            step={50}
            style={{ width: '100%' }}
            size="large"
            className="rounded-lg"
            addonAfter="px"
            placeholder="Auto"
          />
        </Form.Item>
      </Card>

      {/* Button Styling */}
      <Card
        title="Button Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['buttonStyle', 'height']}
              label="Button Height"
              tooltip="Button height in pixels"
            >
              <InputNumber
                min={30}
                max={80}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="42"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['buttonStyle', 'borderRadius']}
              label="Border Radius"
              tooltip="Button corner rounding (px)"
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

          <Col span={6}>
            <Form.Item
              name={['buttonStyle', 'fontSize']}
              label="Font Size"
              tooltip="Button text font size (px)"
            >
              <InputNumber
                min={10}
                max={20}
                step={1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="14"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['buttonStyle', 'fontWeight']}
              label="Font Weight"
              tooltip="Button text font weight"
            >
              <Select
                options={FONT_WEIGHTS}
                placeholder="Select weight"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* CTA Buttons Management */}
      <Card
        title="CTA Buttons"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name="buttons">
          {(fields, { add, remove }) => (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <ButtonItem
                  key={field.key}
                  field={field}
                  index={index}
                  form={form}
                  onRemove={() => remove(field.name)}
                />
              ))}

              <Button
                type="dashed"
                onClick={() =>
                  add({
                    id: `btn-${Date.now()}`,
                    text: 'New Button',
                    type: 'link',
                    backgroundColor: '#ffd532',
                    textColor: '#001c8f',
                    gradientTo: '#ffdd54',
                    icon: 'arrow',
                    showIcon: true,
                  })
                }
                block
                icon={<PlusOutlined />}
                size="large"
              >
                Add Button
              </Button>
            </div>
          )}
        </Form.List>
      </Card>
    </div>
  );
};

const ButtonItem = ({ field, index, form, onRemove }) => {
  const buttonData = form.getFieldValue(['buttons', index]) || {};

  const bgColor = normalizeColor(buttonData.backgroundColor || '#ffd532');
  const textColor = normalizeColor(buttonData.textColor || '#001c8f');
  const gradientTo = normalizeColor(buttonData.gradientTo || '#ffdd54');

  return (
    <Card
      size="small"
      title={`Button ${index + 1}`}
      className="relative border-gray-200"
      extra={
        <Button
          danger
          size="small"
          type="text"
          icon={<DeleteOutlined />}
          onClick={onRemove}
        />
      }
    >
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name={[field.name, 'text']}
            label="Button Text"
            className="mb-3"
          >
            <Input placeholder="Button text" size="large" />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            name={[field.name, 'type']}
            label="Button Type"
            className="mb-3"
          >
            <Select
              options={BUTTON_TYPES}
              placeholder="Select type"
              size="large"
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item name={[field.name, 'icon']} label="Icon" className="mb-3">
            <Select
              options={BUTTON_ICONS}
              placeholder="Select icon"
              size="large"
            />
          </Form.Item>
        </Col>
      </Row>

      {buttonData.type === 'scroll' && (
        <Form.Item
          name={[field.name, 'target']}
          label="Scroll Target"
          className="mb-3"
        >
          <Input placeholder="section-id" size="large" />
        </Form.Item>
      )}

      {buttonData.type === 'phone' && (
        <Form.Item
          name={[field.name, 'phoneNumber']}
          label="Phone Number"
          className="mb-3"
        >
          <Input placeholder="+1234567890" size="large" />
        </Form.Item>
      )}

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name={[field.name, 'backgroundColor']}
            label="Background Color"
            className="mb-0"
          >
            <ColorPicker
              format="hex"
              value={bgColor}
              onChange={(color) =>
                form.setFieldsValue({
                  buttons: form
                    .getFieldValue('buttons')
                    .map((btn, i) =>
                      i === index
                        ? { ...btn, backgroundColor: color.toHexString() }
                        : btn
                    ),
                })
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            name={[field.name, 'gradientTo']}
            label="Gradient End Color"
            className="mb-0"
          >
            <ColorPicker
              format="hex"
              value={gradientTo}
              onChange={(color) =>
                form.setFieldsValue({
                  buttons: form
                    .getFieldValue('buttons')
                    .map((btn, i) =>
                      i === index
                        ? { ...btn, gradientTo: color.toHexString() }
                        : btn
                    ),
                })
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            name={[field.name, 'textColor']}
            label="Text Color"
            className="mb-0"
          >
            <ColorPicker
              format="hex"
              value={textColor}
              onChange={(color) =>
                form.setFieldsValue({
                  buttons: form
                    .getFieldValue('buttons')
                    .map((btn, i) =>
                      i === index
                        ? { ...btn, textColor: color.toHexString() }
                        : btn
                    ),
                })
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name={[field.name, 'showIcon']}
        label="Show Icon"
        valuePropName="checked"
        className="mb-0 mt-3"
      >
        <Switch />
      </Form.Item>
    </Card>
  );
};

export default CTASettings;
