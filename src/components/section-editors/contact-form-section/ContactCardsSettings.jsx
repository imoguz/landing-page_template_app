'use client';

import {
  Form,
  Button,
  Card,
  Input,
  Row,
  Col,
  ColorPicker,
  InputNumber,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { normalizeColor } from '@/utils/helpers';

const { TextArea } = Input;

const ContactCardsSettings = ({ form }) => {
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

      if (paths.length === 4) {
        const parentValue = form.getFieldValue(paths[0]) || [];
        const cardIndex = paths[1];
        const cardValue = parentValue[cardIndex] || {};
        const childValue = cardValue[paths[2]] || {};

        const newParentValue = [...parentValue];
        newParentValue[cardIndex] = {
          ...cardValue,
          [paths[2]]: {
            ...childValue,
            [paths[3]]: value,
          },
        };

        form.setFieldsValue({
          [paths[0]]: newParentValue,
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  return (
    <div className="space-y-6">
      <Card
        title="Info Cards Management"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name="infoCards">
          {(fields, { add, remove }) => (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <Card
                  key={field.key}
                  size="small"
                  title={`Info Card ${index + 1}`}
                  className="relative border-2 border-dashed border-gray-200"
                  extra={
                    <Button
                      danger
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => remove(field.name)}
                      size="small"
                    />
                  }
                >
                  <Row gutter={16}>
                    <Col span={8}>
                      <Form.Item
                        {...field}
                        name={[field.name, 'title']}
                        label="Title"
                        rules={[
                          { required: true, message: 'Please enter title' },
                        ]}
                      >
                        <Input placeholder="Card title" />
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      <Form.Item
                        {...field}
                        name={[field.name, 'icon']}
                        label="Icon"
                      >
                        <Input placeholder="👥" />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        {...field}
                        name={[field.name, 'iconColor']}
                        label="Icon Color"
                      >
                        <ColorPicker
                          format="hex"
                          onChange={(color) =>
                            updateFormValue(
                              ['infoCards', field.name, 'iconColor'],
                              color.toHexString()
                            )
                          }
                          size="large"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    {...field}
                    name={[field.name, 'description']}
                    label="Description"
                    rules={[
                      { required: true, message: 'Please enter description' },
                    ]}
                  >
                    <TextArea rows={2} placeholder="Card description..." />
                  </Form.Item>

                  <Row gutter={16}>
                    <Col span={6}>
                      <Form.Item
                        {...field}
                        name={[field.name, 'backgroundColor']}
                        label="Background Color"
                      >
                        <ColorPicker
                          format="hex"
                          onChange={(color) =>
                            updateFormValue(
                              ['infoCards', field.name, 'backgroundColor'],
                              color.toHexString()
                            )
                          }
                          size="large"
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        {...field}
                        name={[field.name, 'textColor']}
                        label="Text Color"
                      >
                        <ColorPicker
                          format="hex"
                          onChange={(color) =>
                            updateFormValue(
                              ['infoCards', field.name, 'textColor'],
                              color.toHexString()
                            )
                          }
                          size="large"
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        {...field}
                        name={[field.name, 'hoverBackgroundColor']}
                        label="Hover Background"
                      >
                        <ColorPicker
                          format="hex"
                          onChange={(color) =>
                            updateFormValue(
                              ['infoCards', field.name, 'hoverBackgroundColor'],
                              color.toHexString()
                            )
                          }
                          size="large"
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        {...field}
                        name={[field.name, 'hoverTextColor']}
                        label="Hover Text Color"
                      >
                        <ColorPicker
                          format="hex"
                          onChange={(color) =>
                            updateFormValue(
                              ['infoCards', field.name, 'hoverTextColor'],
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
                    id: `card-${Date.now()}`,
                    title: 'New Feature',
                    description: 'Feature description',
                    icon: '⭐',
                    iconColor: '#ef7b3f',
                    backgroundColor: '#ffffff',
                    textColor: '#002E61',
                    hoverBackgroundColor: '#003262',
                    hoverTextColor: '#ffffff',
                  })
                }
                block
                icon={<PlusOutlined />}
                className="mt-4"
              >
                Add Info Card
              </Button>
            </div>
          )}
        </Form.List>
      </Card>
    </div>
  );
};

export default ContactCardsSettings;
