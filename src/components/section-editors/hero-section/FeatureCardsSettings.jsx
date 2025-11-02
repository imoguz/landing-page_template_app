// FeatureCardsSettings.jsx
'use client';

import {
  Card,
  Form,
  Switch,
  ColorPicker,
  Input,
  Row,
  Col,
  InputNumber,
  Button,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { normalizeColor } from '@/utils/helpers';

const { TextArea } = Input;

const FeatureCardsSettings = ({ form }) => {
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
      {/* Feature Cards Visibility */}
      <Card
        title="Feature Cards Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['featureCards', 'showFeatureCards']}
              label="Show Feature Cards"
              valuePropName="checked"
              tooltip="Toggle to show or hide feature cards section"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['featureCards', 'backgroundColor']}
              label="Background Color"
            >
              <ColorPicker
                format="hex"
                onChange={(color) =>
                  updateFormValue(
                    ['featureCards', 'backgroundColor'],
                    color.toHexString()
                  )
                }
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['featureCards', 'topBackgroundColor']}
              label="Top Background Color"
            >
              <ColorPicker
                format="hex"
                onChange={(color) =>
                  updateFormValue(
                    ['featureCards', 'topBackgroundColor'],
                    color.toHexString()
                  )
                }
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Grid Configuration */}
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['featureCards', 'gridConfig', 'xs']}
              label="XS Columns"
              tooltip="Columns on extra small devices"
            >
              <InputNumber min={1} max={6} className="w-full" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={['featureCards', 'gridConfig', 'sm']}
              label="SM Columns"
              tooltip="Columns on small devices"
            >
              <InputNumber min={1} max={6} className="w-full" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={['featureCards', 'gridConfig', 'md']}
              label="MD Columns"
              tooltip="Columns on medium devices"
            >
              <InputNumber min={1} max={6} className="w-full" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={['featureCards', 'gridConfig', 'lg']}
              label="LG Columns"
              tooltip="Columns on large devices"
            >
              <InputNumber min={1} max={6} className="w-full" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['featureCards', 'gridConfig', 'gapX']}
              label="Horizontal Gap"
              tooltip="Horizontal spacing between cards"
            >
              <InputNumber
                min={0}
                max={48}
                className="w-full"
                addonAfter="px"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name={['featureCards', 'gridConfig', 'gapY']}
              label="Vertical Gap"
              tooltip="Vertical spacing between cards"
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
      </Card>

      {/* Cards Management */}
      <Card
        title="Feature Cards"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name={['featureCards', 'cards']}>
          {(fields, { add, remove, move }) => (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <Card
                  key={field.key}
                  size="small"
                  title={`Card ${index + 1}`}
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
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'frontTitle']}
                        label="Front Title"
                        rules={[{ required: true }]}
                      >
                        <Input placeholder="Front title" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'backTitle']}
                        label="Back Title"
                        rules={[{ required: true }]}
                      >
                        <Input placeholder="Back title" />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'frontDesc']}
                        label="Front Description"
                      >
                        <TextArea rows={2} placeholder="Front description" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'backDesc']}
                        label="Back Description"
                      >
                        <TextArea rows={2} placeholder="Back description" />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item name={[field.name, 'image']} label="Image URL">
                        <Input placeholder="/image.jpg" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        name={[field.name, 'buttonText']}
                        label="Button Text"
                      >
                        <Input placeholder="Get a Free Quote" />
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
                    frontTitle: 'New Service',
                    frontDesc: 'Service description',
                    backTitle: 'Service Details',
                    backDesc: 'Detailed service information',
                    image: '/service.jpg',
                    buttonText: 'Get a Free Quote',
                  })
                }
                block
                icon={<PlusOutlined />}
                size="large"
              >
                Add Card
              </Button>
            </div>
          )}
        </Form.List>
      </Card>
    </div>
  );
};

export default FeatureCardsSettings;
