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
import { FONT_WEIGHTS } from '@/utils/options';
import { normalizeColor } from '@/utils/helpers';

const { TextArea } = Input;

const HeroTextSettings = ({ form }) => {
  const getColorValue = (path, defaultValue = '#000000') => {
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

      if (paths.length === 2) {
        const currentValue = form.getFieldValue(paths[0]) || {};
        form.setFieldsValue({
          [paths[0]]: {
            ...currentValue,
            [paths[1]]: value,
          },
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  const heroTextColor = getColorValue(['heroText', 'color'], '#1f2937');

  return (
    <Card title="Hero Text" size="small" className="shadow-sm border-gray-200">
      <div className="space-y-4">
        <Form.Item
          name={['heroText', 'text']}
          label="Hero Text"
          tooltip="Main headline text for the header"
        >
          <TextArea
            rows={3}
            placeholder="Enter your main headline text..."
            size="large"
            className="rounded-lg"
          />
        </Form.Item>

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['heroText', 'fontSize']}
              label="Font Size"
              tooltip="Hero text font size (px)"
            >
              <InputNumber
                min={16}
                max={48}
                step={1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="26"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['heroText', 'fontWeight']}
              label="Font Weight"
              tooltip="Hero text font weight"
            >
              <Select
                options={FONT_WEIGHTS.filter((weight) =>
                  ['500', '600', '700', '800'].includes(weight.value)
                )}
                placeholder="Select weight"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['heroText', 'alignment']}
              label="Text Alignment"
              tooltip="Hero text alignment"
            >
              <Select
                options={[
                  { label: 'Left', value: 'left' },
                  { label: 'Center', value: 'center' },
                  { label: 'Right', value: 'right' },
                ]}
                placeholder="Select alignment"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['heroText', 'color']}
              label="Text Color"
              tooltip="Hero text color"
            >
              <ColorPicker
                format="hex"
                value={heroTextColor}
                onChange={(color) =>
                  updateFormValue(['heroText', 'color'], color.toHexString())
                }
                size="large"
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
        </Row>
      </div>
    </Card>
  );
};

export default HeroTextSettings;
