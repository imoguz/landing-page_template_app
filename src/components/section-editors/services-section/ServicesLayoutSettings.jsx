'use client';

import { Form, Card, Row, Col, InputNumber, Select, Input } from 'antd';
import ImageUpload from '@/components/common/ImageUpload';
import { ANIMATION_OPTIONS } from '@/utils/options';

const ServicesLayoutSettings = ({
  form,
  imageState,
  onImageChange,
  onImageRemove,
}) => {
  return (
    <div className="space-y-6">
      {/* Layout Configuration */}
      <Card
        title="Layout Configuration"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['layout', 'desktopLayout']}
              label="Desktop Layout"
              tooltip="How services are arranged on desktop"
            >
              <Select
                options={[
                  { value: 'surround', label: 'Surround Image' },
                  { value: 'grid', label: 'Grid Layout' },
                  { value: 'list', label: 'List Layout' },
                ]}
                placeholder="Select layout"
                className="w-full"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['layout', 'mobileLayout']}
              label="Mobile Layout"
              tooltip="How services are arranged on mobile"
            >
              <Select
                options={[
                  { value: 'split', label: 'Split with Image' },
                  { value: 'grid', label: 'Grid Layout' },
                  { value: 'list', label: 'List Layout' },
                ]}
                placeholder="Select layout"
                className="w-full"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['layout', 'gridGap']}
              label="Grid Gap"
              tooltip="Space between cards"
            >
              <InputNumber
                min={0}
                max={48}
                className="w-full"
                addonAfter="px"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['layout', 'imageSize', 'width']}
              label="Image Width"
              tooltip="Center image width"
            >
              <InputNumber
                min={100}
                max={800}
                className="w-full"
                addonAfter="px"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['layout', 'imageSize', 'height']}
              label="Image Height"
              tooltip="Center image height"
            >
              <InputNumber
                min={100}
                max={800}
                className="w-full"
                addonAfter="px"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['centerImage', 'opacity']}
              label="Image Opacity"
              tooltip="Center image transparency"
            >
              <InputNumber min={0.1} max={1} step={0.1} className="w-full" />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Center Image Upload */}
      <Card
        title="Center Image"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <ImageUpload
              value={imageState.url}
              onChange={onImageChange}
              onRemove={onImageRemove}
              aspectRatio={416 / 435}
            />
          </Col>
          <Col span={12}>
            <Form.Item
              name={['centerImage', 'alt']}
              label="Alt Text"
              tooltip="Image description for accessibility"
            >
              <Input placeholder="Enter image description" />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Animation Settings */}
      <Card
        title="Animation Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="cardsAnimationType"
              label="Cards Animation"
              tooltip="Animation for service cards"
            >
              <Select
                options={ANIMATION_OPTIONS}
                placeholder="Select animation"
                className="w-full"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="imageAnimationType"
              label="Image Animation"
              tooltip="Animation for center image"
            >
              <Select
                options={ANIMATION_OPTIONS}
                placeholder="Select animation"
                className="w-full"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ServicesLayoutSettings;
