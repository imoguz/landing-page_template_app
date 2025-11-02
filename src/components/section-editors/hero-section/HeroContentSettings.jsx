// HeroContentSettings.jsx - Güncellenmiş
'use client';

import {
  Card,
  Form,
  Input,
  Button,
  Row,
  Col,
  ColorPicker,
  InputNumber,
  Select,
  Switch,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { normalizeColor } from '@/utils/helpers';
import { FONT_WEIGHTS } from '@/utils/options';
import ButtonSettings from '../common-settings/ButtonSettings';

const { TextArea } = Input;

const HeroContentSettings = ({ form }) => {
  const getColorValue = (path, defaultValue = '#ffffff') => {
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

      if (paths.length === 1) {
        form.setFieldsValue({ [paths[0]]: value });
      } else if (paths.length === 2) {
        const currentValue = form.getFieldValue(paths[0]) || {};
        form.setFieldsValue({
          [paths[0]]: { ...currentValue, [paths[1]]: value },
        });
      } else if (paths.length === 3) {
        const parentValue = form.getFieldValue(paths[0]) || {};
        const childValue = parentValue[paths[1]] || {};

        form.setFieldsValue({
          [paths[0]]: {
            ...parentValue,
            [paths[1]]: { ...childValue, [paths[2]]: value },
          },
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  return (
    <div className="space-y-5">
      {/* Features List */}
      <Card
        title="Features List"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name={['heroContent', 'features']}>
          {(fields, { add, remove, move }) => (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <Card
                  key={field.key}
                  size="small"
                  title={`Feature ${index + 1}`}
                  className="border-gray-100"
                  extra={
                    <div className="flex space-x-2">
                      <Button
                        size="small"
                        icon={<ArrowUpOutlined />}
                        disabled={index === 0}
                        onClick={() => move(index, index - 1)}
                      />
                      <Button
                        size="small"
                        icon={<ArrowDownOutlined />}
                        disabled={index === fields.length - 1}
                        onClick={() => move(index, index + 1)}
                      />
                      <Button
                        danger
                        size="small"
                        icon={<DeleteOutlined />}
                        onClick={() => remove(field.name)}
                      />
                    </div>
                  }
                >
                  <Row gutter={16}>
                    <Col span={24}>
                      <Form.Item
                        name={[field.name, 'title']}
                        label="Title"
                        rules={[
                          { required: true, message: 'Title is required' },
                        ]}
                      >
                        <Input placeholder="Feature title" size="large" />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={24}>
                      <Form.Item
                        name={[field.name, 'description']}
                        label="Description"
                        rules={[
                          {
                            required: true,
                            message: 'Description is required',
                          },
                        ]}
                      >
                        <Input placeholder="Feature description" size="large" />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'icon']}
                        label="Icon"
                        rules={[
                          { required: true, message: 'Icon is required' },
                        ]}
                      >
                        <Input placeholder="🚀" size="large" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'iconColor']}
                        label="Icon Color"
                      >
                        <ColorPicker
                          format="hex"
                          onChange={(color) =>
                            updateFormValue(
                              [
                                'heroContent',
                                'features',
                                field.name,
                                'iconColor',
                              ],
                              color.toHexString()
                            )
                          }
                          size="large"
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Card>
              ))}

              <Button
                type="dashed"
                onClick={() =>
                  add({
                    id: `feature-${Date.now()}`,
                    title: 'New Feature',
                    description: 'Feature description',
                    icon: '⭐',
                    iconColor: '#77b255',
                  })
                }
                block
                icon={<PlusOutlined />}
                size="large"
              >
                Add Feature
              </Button>
            </div>
          )}
        </Form.List>
      </Card>

      {/* Buttons Settings - Güncellenmiş */}
      <Row gutter={24}>
        {/* Primary Button */}
        <Col span={12}>
          <ButtonSettings
            form={form}
            basePath={['heroContent', 'buttons', 'primary']}
            buttonName="Primary Button"
            showIconSettings={true}
            showLinkSettings={true}
          />
        </Col>

        {/* Secondary Button */}
        <Col span={12}>
          <ButtonSettings
            form={form}
            basePath={['heroContent', 'buttons', 'secondary']}
            buttonName="Secondary Button"
            showIconSettings={true}
            showLinkSettings={true}
          />
        </Col>
      </Row>
    </div>
  );
};

export default HeroContentSettings;
