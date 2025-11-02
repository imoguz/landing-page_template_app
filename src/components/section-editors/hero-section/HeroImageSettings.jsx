'use client';

import {
  Card,
  Form,
  Switch,
  InputNumber,
  ColorPicker,
  Row,
  Col,
  Button,
  Select,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { normalizeColor } from '@/utils/helpers';
import { SHADOW_OPTIONS } from '@/utils/options';

const HeroImageSettings = ({
  form,
  heroImageStates,
  onHeroImageChange,
  onHeroImageRemove,
}) => {
  const getColorValue = (path, defaultValue = '#ffffff') => {
    try {
      const colorValue = form.getFieldValue(path);
      return normalizeColor(colorValue || defaultValue);
    } catch (error) {
      return normalizeColor(defaultValue);
    }
  };

  const backgroundColor = getColorValue(
    ['heroImage', 'backgroundColor'],
    '#ffffff'
  );

  return (
    <div className="space-y-5">
      {/* Image Gallery Settings */}
      <Card
        title="Image Gallery"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['heroImage', 'showImage']}
              label="Show Image Gallery"
              valuePropName="checked"
              tooltip="Toggle to show or hide the image gallery"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['heroImage', 'autoplay']}
              label="Autoplay"
              valuePropName="checked"
              tooltip="Automatically rotate images"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['heroImage', 'autoplayDelay']}
              label="Autoplay Delay"
              tooltip="Delay between image transitions in milliseconds"
            >
              <InputNumber
                min={1000}
                max={10000}
                step={500}
                className="w-full"
                addonAfter="ms"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['heroImage', 'showNavigation']}
              label="Show Navigation"
              valuePropName="checked"
              tooltip="Show next/previous buttons"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['heroImage', 'showPagination']}
              label="Show Pagination"
              valuePropName="checked"
              tooltip="Show dots indicator"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['heroImage', 'borderRadius']}
              label="Border Radius"
              tooltip="Image container corner rounding"
            >
              <InputNumber
                min={0}
                max={32}
                step={2}
                className="w-full"
                addonAfter="px"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['heroImage', 'backgroundColor']}
              label="Background Color"
              tooltip="Image container background color"
            >
              <ColorPicker
                format="hex"
                value={backgroundColor}
                onChange={(color) =>
                  form.setFieldsValue({
                    heroImage: {
                      ...form.getFieldValue('heroImage'),
                      backgroundColor: color.toHexString(),
                    },
                  })
                }
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name={['heroImage', 'shadow']}
              label="Shadow"
              tooltip="Container shadow style"
            >
              <Select options={SHADOW_OPTIONS} placeholder="Select shadow" />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Images Management */}
      <Card
        title="Gallery Images"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name={['heroImage', 'images']}>
          {(fields, { add, remove }) => (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fields.map((field, index) => {
                const imageId = `hero-image-${index}`;
                const imageData = form.getFieldValue([
                  'heroImage',
                  'images',
                  index,
                ]);

                return (
                  <Card
                    key={field.key}
                    size="small"
                    title={`Image ${index + 1}`}
                    className="relative"
                    extra={
                      <Button
                        danger
                        size="small"
                        type="text"
                        icon={<DeleteOutlined />}
                        onClick={() => {
                          remove(field.name);
                          onHeroImageRemove(imageId);
                        }}
                      />
                    }
                  >
                    <ImageUpload
                      value={imageData}
                      onChange={(imageState) =>
                        onHeroImageChange(imageId, imageState)
                      }
                    />
                  </Card>
                );
              })}

              <div className="border border-dashed border-gray-200 rounded-lg flex justify-center items-center min-h-[200px]">
                <Button
                  type="dashed"
                  className="w-full h-full border-0"
                  onClick={() => add('')}
                  icon={<PlusOutlined />}
                >
                  Add Image
                </Button>
              </div>
            </div>
          )}
        </Form.List>
      </Card>
    </div>
  );
};

export default HeroImageSettings;
