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
  Button,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { FONT_WEIGHTS } from '@/utils/options';
import { normalizeColor } from '@/utils/helpers';

const NavigationSettings = ({ form, project = [] }) => {
  const sectionOptions = project?.sections
    ?.filter((section) => section.isActive && section.template?.slug)
    .map((section) => ({
      label: section?.title || 'Unnamed Section',
      value: section?.template?.slug,
    }));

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
      console.log('Form update error:', error);
    }
  };

  const navBgColor = getColorValue(
    ['navigation', 'backgroundColor'],
    '#ffffff'
  );
  const navTextColor = getColorValue(['navigation', 'textColor'], '#003262');
  const navHoverColor = getColorValue(['navigation', 'hoverColor'], '#FF0000');

  return (
    <div className="space-y-6">
      {/* Navigation Styling */}
      <Card
        title="Navigation Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['navigation', 'backgroundColor']}
              label="Background Color"
              tooltip="Navigation background color"
            >
              <ColorPicker
                format="hex"
                value={navBgColor}
                onChange={(color) =>
                  updateFormValue(
                    ['navigation', 'backgroundColor'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['navigation', 'textColor']}
              label="Text Color"
              tooltip="Navigation text color"
            >
              <ColorPicker
                format="hex"
                value={navTextColor}
                onChange={(color) =>
                  updateFormValue(
                    ['navigation', 'textColor'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['navigation', 'hoverColor']}
              label="Hover Color"
              tooltip="Navigation hover color"
            >
              <ColorPicker
                format="hex"
                value={navHoverColor}
                onChange={(color) =>
                  updateFormValue(
                    ['navigation', 'hoverColor'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['navigation', 'fontSize']}
              label="Font Size"
              tooltip="Navigation font size (px)"
            >
              <InputNumber
                min={12}
                max={24}
                step={1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="16"
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name={['navigation', 'fontWeight']}
              label="Font Weight"
              tooltip="Navigation font weight"
            >
              <Select
                options={FONT_WEIGHTS.filter((weight) =>
                  ['500', '600', '700'].includes(weight.value)
                )}
                placeholder="Select weight"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Navigation Items */}
      <Card
        title="Navigation Items"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name={['navigation', 'items']}>
          {(fields, { add, remove }) => (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <Row key={field.key} gutter={16} align="middle">
                  <Col span={8}>
                    <Form.Item
                      {...field}
                      name={[field.name, 'name']}
                      label={`Item ${index + 1} Name`}
                      rules={[{ required: true, message: 'Name is required' }]}
                    >
                      <Input placeholder="Enter navigation menu item" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      {...field}
                      name={[field.name, 'href']}
                      label="Scroll To Section"
                    >
                      <Select
                        placeholder="Select the section to scroll when clicked"
                        options={sectionOptions}
                        showSearch
                        optionFilterProp="label"
                        allowClear
                      />
                    </Form.Item>
                  </Col>
                  <Col span={4}>
                    <Button
                      danger
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => remove(field.name)}
                      className="mt-2"
                    />
                  </Col>
                </Row>
              ))}

              <Button
                type="dashed"
                onClick={() => add({ name: '', href: '' })}
                icon={<PlusOutlined />}
                className="px-36 mx-auto block"
              >
                Add Navigation Item
              </Button>
            </div>
          )}
        </Form.List>
      </Card>
    </div>
  );
};

export default NavigationSettings;
