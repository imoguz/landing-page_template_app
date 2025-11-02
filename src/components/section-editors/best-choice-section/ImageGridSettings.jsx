'use client';

import { Form, Card, Input, InputNumber, Button, Switch, Row, Col } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';

const ImageGridSettings = ({
  form,
  imageStates,
  onImageChange,
  onImageRemove,
}) => {
  const ImageGridSection = ({ gridName, title, defaultHeight }) => {
    return (
      <Card title={title} size="small" className="shadow-sm border-gray-200">
        <Form.Item
          name={[gridName, 'show']}
          label={`Show ${title}`}
          valuePropName="checked"
          tooltip={`Toggle to show or hide ${title.toLowerCase()}`}
          className="mb-4"
        >
          <Switch />
        </Form.Item>

        {/* Grid Configuration */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Form.Item
            name={[gridName, 'gridCols', 'mobile']}
            label="Mobile Columns"
            tooltip="Number of columns on mobile devices"
          >
            <InputNumber
              min={1}
              max={4}
              style={{ width: '100%' }}
              size="large"
              placeholder="2"
            />
          </Form.Item>

          <Form.Item
            name={[gridName, 'gridCols', 'tablet']}
            label="Tablet Columns"
            tooltip="Number of columns on tablet devices"
          >
            <InputNumber
              min={1}
              max={6}
              style={{ width: '100%' }}
              size="large"
              placeholder="3"
            />
          </Form.Item>

          <Form.Item
            name={[gridName, 'gridCols', 'desktop']}
            label="Desktop Columns"
            tooltip="Number of columns on desktop devices"
          >
            <InputNumber
              min={1}
              max={8}
              style={{ width: '100%' }}
              size="large"
              placeholder="3"
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Form.Item
            name={[gridName, 'gap']}
            label="Grid Gap"
            tooltip="Space between grid items in pixels"
          >
            <InputNumber
              min={0}
              max={100}
              style={{ width: '100%' }}
              size="large"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>

          <Form.Item
            name={[gridName, 'height']}
            label="Image Height"
            tooltip="Height of images in pixels"
          >
            <InputNumber
              min={100}
              max={500}
              style={{ width: '100%' }}
              size="large"
              addonAfter="px"
              placeholder={defaultHeight.toString()}
            />
          </Form.Item>
        </div>

        {/* Images Management */}
        <Form.List name={[gridName, 'images']}>
          {(fields, { add, remove }) => (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-gray-700">
                  Images
                </label>
                <Button
                  type="dashed"
                  icon={<PlusOutlined />}
                  onClick={() =>
                    add({
                      id: `img-${Date.now()}`,
                      title: 'New Image',
                      src: null,
                    })
                  }
                  size="small"
                >
                  Add Image
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fields.map((field, index) => {
                  const imageData =
                    form.getFieldValue([gridName, 'images', index]) || {};
                  const imageId = imageData._id || imageData.id || field.key;

                  return (
                    <Card
                      key={field.key}
                      size="small"
                      className="relative"
                      extra={
                        <Button
                          danger
                          type="text"
                          icon={<DeleteOutlined />}
                          onClick={() => {
                            remove(field.name);
                            onImageRemove(imageId);
                          }}
                          size="small"
                        />
                      }
                    >
                      <div className="space-y-3">
                        <ImageUpload
                          value={imageData.src || imageData.url}
                          onChange={(imageState) =>
                            onImageChange(imageId, imageState)
                          }
                        />

                        <Form.Item
                          {...field}
                          name={[field.name, 'title']}
                          label="Image Title"
                          className="mb-0"
                        >
                          <Input placeholder="Enter image title" />
                        </Form.Item>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </Form.List>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <ImageGridSection
        gridName="thumbnailGrid"
        title="Thumbnail Grid"
        defaultHeight={160}
      />

      <ImageGridSection
        gridName="bottomGrid"
        title="Bottom Image Grid"
        defaultHeight={288}
      />
    </div>
  );
};

export default ImageGridSettings;
