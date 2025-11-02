'use client';

import { Form, Card, Row, Col, InputNumber } from 'antd';
import ImageUpload from '@/components/common/ImageUpload';

const LogoSettings = ({ form, onLogoChange }) => {
  return (
    <Card
      title="Logo Settings"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={8}>
          <div className="mb-4">
            <Form.Item
              label="Logo Image"
              tooltip="Upload your company logo"
              className="mb-0"
            >
              <ImageUpload
                value={form.getFieldValue(['logo', 'url'])}
                onChange={onLogoChange}
                maxCount={1}
              />
            </Form.Item>
          </div>
        </Col>

        <Col span={16}>
          <Row gutter={16} className="mb-4">
            <Col span={12}>
              <Form.Item
                name={['logo', 'width']}
                label="Logo Width"
                tooltip="Logo width in pixels"
                className="mb-0"
              >
                <InputNumber
                  min={50}
                  max={500}
                  step={10}
                  style={{ width: '100%' }}
                  size="large"
                  className="rounded-lg"
                  addonAfter="px"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name={['logo', 'height']}
                label="Logo Height"
                tooltip="Logo height in pixels"
                className="mb-0"
              >
                <InputNumber
                  min={50}
                  max={500}
                  step={10}
                  style={{ width: '100%' }}
                  size="large"
                  className="rounded-lg"
                  addonAfter="px"
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name={['logo', 'paddingX']}
                label="Horizontal Padding"
                tooltip="Logo horizontal padding in pixels"
                className="mb-0"
              >
                <InputNumber
                  min={0}
                  max={100}
                  step={2}
                  style={{ width: '100%' }}
                  size="large"
                  className="rounded-lg"
                  addonAfter="px"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name={['logo', 'paddingY']}
                label="Vertical Padding"
                tooltip="Logo vertical padding in pixels"
                className="mb-0"
              >
                <InputNumber
                  min={0}
                  max={100}
                  step={2}
                  style={{ width: '100%' }}
                  size="large"
                  className="rounded-lg"
                  addonAfter="px"
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  );
};

export default LogoSettings;
