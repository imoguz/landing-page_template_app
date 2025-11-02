'use client';

import {
  Form,
  Card,
  Input,
  ColorPicker,
  InputNumber,
  Select,
  Button,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { FONT_WEIGHTS } from '@/utils/options';
import { normalizeColor } from '@/utils/helpers';

const { TextArea } = Input;

const FeaturesSettings = ({ form }) => {
  const updateFormValue = (path, value) => {
    try {
      const paths = Array.isArray(path) ? path : [path];

      if (paths.length === 3) {
        const parentValue = form.getFieldValue(paths[0]) || {};
        const childValue = parentValue[paths[1]] || {};

        form.setFieldsValue({
          [paths[0]]: {
            ...parentValue,
            [paths[1]]: {
              ...childValue,
              [paths[2]]: value,
            },
          },
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  const FeatureSection = ({ side, title }) => {
    const titleColor =
      form.getFieldValue(['features', side, 'titleColor']) || '#1f2937';
    const itemColor =
      form.getFieldValue(['features', side, 'itemColor']) || '#212121';
    const iconColor =
      form.getFieldValue(['features', side, 'iconColor']) || '#52c41a';
    const backgroundColor =
      form.getFieldValue(['features', side, 'backgroundColor']) || '#ffffff';

    return (
      <Card title={title} size="small" className="shadow-sm border-gray-200">
        <div className="space-y-4">
          {/* Title Settings */}
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name={['features', side, 'title']}
              label="Section Title"
              tooltip={`Title for ${side} features section`}
            >
              <Input placeholder="Enter section title" size="large" />
            </Form.Item>

            <Form.Item
              name={['features', side, 'titleFontSize']}
              label="Title Font Size"
              tooltip="Title font size in pixels"
            >
              <InputNumber
                min={16}
                max={32}
                step={1}
                style={{ width: '100%' }}
                size="large"
                addonAfter="px"
                placeholder="20"
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name={['features', side, 'titleFontWeight']}
              label="Title Font Weight"
              tooltip="Title font weight"
            >
              <Select
                options={FONT_WEIGHTS}
                placeholder="Select weight"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name={['features', side, 'titleColor']}
              label="Title Color"
              tooltip="Title text color"
            >
              <ColorPicker
                format="hex"
                value={normalizeColor(titleColor)}
                onChange={(color) =>
                  updateFormValue(
                    ['features', side, 'titleColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </div>

          {/* Background Color */}
          <Form.Item
            name={['features', side, 'backgroundColor']}
            label="Background Color"
            tooltip="Background color for this features section"
          >
            <ColorPicker
              format="hex"
              value={normalizeColor(backgroundColor)}
              onChange={(color) =>
                updateFormValue(
                  ['features', side, 'backgroundColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>

          {/* Items List */}
          <Form.List name={['features', side, 'items']}>
            {(fields, { add, remove }) => (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700">
                    Feature Items
                  </label>
                  <Button
                    type="dashed"
                    icon={<PlusOutlined />}
                    onClick={() => add('New feature item')}
                    size="small"
                  >
                    Add Item
                  </Button>
                </div>

                {fields.map((field, index) => (
                  <div key={field.key} className="flex items-start gap-2">
                    <Form.Item {...field} className="flex-1 mb-0">
                      <Input
                        placeholder="Enter feature item"
                        size="large"
                        prefix={
                          <div className="flex items-center">
                            <ColorPicker
                              size="small"
                              value={normalizeColor(iconColor)}
                              onChange={(color) =>
                                updateFormValue(
                                  ['features', side, 'iconColor'],
                                  color.toHexString()
                                )
                              }
                            />
                          </div>
                        }
                      />
                    </Form.Item>
                    <Button
                      danger
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => remove(field.name)}
                      className="mt-1"
                    />
                  </div>
                ))}
              </div>
            )}
          </Form.List>

          {/* Item Text Color */}
          <Form.Item
            name={['features', side, 'itemColor']}
            label="Item Text Color"
            tooltip="Color for feature items text"
          >
            <ColorPicker
              format="hex"
              value={normalizeColor(itemColor)}
              onChange={(color) =>
                updateFormValue(
                  ['features', side, 'itemColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <FeatureSection side="left" title="Left Features Section" />
      <FeatureSection side="right" title="Right Features Section" />
    </div>
  );
};

export default FeaturesSettings;
