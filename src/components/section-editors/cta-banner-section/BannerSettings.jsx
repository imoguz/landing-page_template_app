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
import { BACKGROUND_SIZES, BACKGROUND_POSITIONS } from '@/utils/options';

const BannerSettings = ({ form }) => {
  const getColorValue = (path, defaultValue = '#ffffff') => {
    try {
      const colorValue = form.getFieldValue(path);
      return normalizeColor(colorValue || defaultValue);
    } catch (error) {
      return normalizeColor(defaultValue);
    }
  };

  const overlayColor = getColorValue(
    ['banner', 'overlayColor'],
    'rgba(0,0,0,0.3)'
  );

  return (
    <div className="space-y-5">
      <Card
        title="Background Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['banner', 'backgroundImage']}
              label="Background Image URL"
              tooltip="URL for the background image"
            >
              <Input
                placeholder="/molecules.jpg"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['banner', 'backgroundSize']}
              label="Background Size"
              tooltip="How the background image should be sized"
            >
              <Select
                options={BACKGROUND_SIZES}
                placeholder="cover"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['banner', 'backgroundPosition']}
              label="Background Position"
              tooltip="Position of the background image"
            >
              <Select
                options={BACKGROUND_POSITIONS}
                placeholder="center"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['banner', 'overlayColor']}
              label="Overlay Color"
              tooltip="Color overlay on top of background image"
            >
              <ColorPicker
                format="hex"
                value={overlayColor}
                onChange={(color) =>
                  form.setFieldsValue({
                    banner: {
                      ...form.getFieldValue('banner'),
                      overlayColor: color.toHexString(),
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

          <Col span={8}>
            <Form.Item
              name={['banner', 'borderRadius']}
              label="Border Radius"
              tooltip="Corner rounding of the banner (px)"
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
        </Row>

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['banner', 'paddingX']}
              label="Horizontal Padding"
              tooltip="Left and right padding (px)"
            >
              <InputNumber
                min={0}
                max={100}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="32"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['banner', 'paddingY']}
              label="Vertical Padding"
              tooltip="Top and bottom padding (px)"
            >
              <InputNumber
                min={0}
                max={100}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="24"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default BannerSettings;
