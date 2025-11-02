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
  Select,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { normalizeColor } from '@/utils/helpers';
import { ALIGNMENT, FONT_WEIGHTS } from '@/utils/options';

const { TextArea } = Input;

const getColorValue = (form, path, defaultValue = '#ffffff') => {
  try {
    const colorValue = form.getFieldValue(path);
    return normalizeColor(colorValue || defaultValue);
  } catch (error) {
    return normalizeColor(defaultValue);
  }
};

const updateFormValue = (form, path, value) => {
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

const ServicesManagement = ({ form }) => {
  return (
    <Card
      title="Services Management"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Form.List name="services">
        {(fields, { add, remove, move }) => (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map((field, index) => (
              <ServiceItem
                key={field.key}
                field={field}
                index={index}
                form={form}
                onMove={move}
                onRemove={remove}
                totalFields={fields.length}
              />
            ))}

            <AddServiceButton onAdd={add} />
          </div>
        )}
      </Form.List>
    </Card>
  );
};

const ServiceItem = ({ field, index, form, onMove, onRemove, totalFields }) => {
  return (
    <Card
      size="small"
      title={`Service ${index + 1}`}
      className="relative group hover:border-gray-300 transition-colors"
      extra={
        <ServiceActions
          index={index}
          totalFields={totalFields}
          onMove={onMove}
          onRemove={() => onRemove(field.name)}
        />
      }
    >
      <Form.Item
        name={[field.name, 'icon']}
        label="Icon"
        tooltip="Emoji or icon representation"
      >
        <Input
          placeholder="🎨, 👕, 🔧, etc."
          size="large"
          className="text-2xl text-center"
        />
      </Form.Item>

      <Form.Item
        name={[field.name, 'title']}
        label="Title"
        tooltip="Service title"
      >
        <Input placeholder="Enter service title" />
      </Form.Item>

      <Form.Item
        name={[field.name, 'description']}
        label="Description"
        tooltip="Service description"
      >
        <TextArea rows={3} placeholder="Enter service description..." />
      </Form.Item>
    </Card>
  );
};

const ServiceActions = ({ index, totalFields, onMove, onRemove }) => (
  <div className="hidden group-hover:flex items-center space-x-2">
    <Button
      size="small"
      icon={<ArrowLeftOutlined />}
      disabled={index === 0}
      onClick={() => onMove(index, index - 1)}
    />
    <Button
      size="small"
      icon={<ArrowRightOutlined />}
      disabled={index === totalFields - 1}
      onClick={() => onMove(index, index + 1)}
    />
    <Button
      danger
      size="small"
      type="text"
      icon={<DeleteOutlined />}
      onClick={onRemove}
    />
  </div>
);

const AddServiceButton = ({ onAdd }) => (
  <div className="border border-dashed border-gray-200 hover:bg-gray-50 rounded-lg flex justify-center items-center transition-colors">
    <Button
      type="dashed"
      className="w-full h-full min-h-[200px] border-0"
      onClick={() =>
        onAdd({
          id: `service-${Date.now()}`,
          icon: '⭐',
          title: 'New Service',
          description: 'Service description',
        })
      }
    >
      <div className="flex flex-col items-center justify-center space-y-2">
        <PlusOutlined className="text-4xl text-gray-500" />
        <span className="text-gray-400">Add New Service</span>
      </div>
    </Button>
  </div>
);

const TextStylingSection = ({ form, fieldName, title, defaultColor }) => {
  const color = getColorValue(
    form,
    ['cardsStyle', fieldName, 'color'],
    defaultColor
  );

  return (
    <div>
      <h4 className="font-medium text-gray-700 mb-4">{title}</h4>
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'fontSize']}
            label="Font Size"
          >
            <InputNumber
              min={10}
              max={32}
              step={1}
              className="w-full"
              addonAfter="px"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'fontWeight']}
            label="Font Weight"
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              className="w-full"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'textAlign']}
            label="Text Align"
          >
            <Select
              options={ALIGNMENT}
              placeholder="Select alignment"
              className="w-full"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'color']}
            label="Text Color"
          >
            <ColorPicker
              format="hex"
              value={color}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', fieldName, 'color'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>
    </div>
  );
};

const IconStylingSection = ({ form }) => {
  const iconBgColor = getColorValue(
    form,
    ['cardsStyle', 'icon', 'backgroundColor'],
    '#1c244b'
  );
  const iconHoverBgColor = getColorValue(
    form,
    ['cardsStyle', 'icon', 'hoverBackgroundColor'],
    '#ffffff'
  );
  const iconColor = getColorValue(
    form,
    ['cardsStyle', 'icon', 'color'],
    '#ffffff'
  );
  const iconHoverColor = getColorValue(
    form,
    ['cardsStyle', 'icon', 'hoverColor'],
    '#003262'
  );

  return (
    <Card
      title="Icon Styling"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'icon', 'size']}
            label="Icon Size"
            tooltip="Icon size in pixels"
          >
            <InputNumber min={16} max={96} className="w-full" addonAfter="px" />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'icon', 'borderRadius']}
            label="Border Radius"
            tooltip="Icon container corner rounding"
          >
            <InputNumber min={0} max={24} className="w-full" addonAfter="px" />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'icon', 'backgroundColor']}
            label="Background Color"
          >
            <ColorPicker
              format="hex"
              value={iconBgColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', 'icon', 'backgroundColor'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item name={['cardsStyle', 'icon', 'color']} label="Icon Color">
            <ColorPicker
              format="hex"
              value={iconColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', 'icon', 'color'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'icon', 'hoverBackgroundColor']}
            label="Hover BG Color"
          >
            <ColorPicker
              format="hex"
              value={iconHoverBgColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', 'icon', 'hoverBackgroundColor'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'icon', 'hoverColor']}
            label="Hover Icon Color"
          >
            <ColorPicker
              format="hex"
              value={iconHoverColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', 'icon', 'hoverColor'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

const CardStylingSection = ({ form }) => {
  const cardBgColor = getColorValue(
    form,
    ['cardsStyle', 'card', 'backgroundColor'],
    '#ffffff'
  );
  const cardHoverBgColor = getColorValue(
    form,
    ['cardsStyle', 'card', 'hoverBackgroundColor'],
    '#1c244b'
  );
  const borderColor = getColorValue(
    form,
    ['cardsStyle', 'card', 'borderColor'],
    '#f3f4f6'
  );

  return (
    <Card
      title="Card Styling"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'card', 'maxWidth']}
            label="Max Width"
            tooltip="Maximum card width"
          >
            <InputNumber
              min={200}
              max={600}
              className="w-full"
              addonAfter="px"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'card', 'padding']}
            label="Padding"
            tooltip="Card inner spacing"
          >
            <InputNumber min={8} max={48} className="w-full" addonAfter="px" />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'card', 'borderRadius']}
            label="Border Radius"
            tooltip="Card corner rounding"
          >
            <InputNumber min={0} max={24} className="w-full" addonAfter="px" />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'card', 'backgroundColor']}
            label="Background Color"
          >
            <ColorPicker
              format="hex"
              value={cardBgColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', 'card', 'backgroundColor'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'card', 'hoverBackgroundColor']}
            label="Hover BG Color"
          >
            <ColorPicker
              format="hex"
              value={cardHoverBgColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', 'card', 'hoverBackgroundColor'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'card', 'borderColor']}
            label="Border Color"
          >
            <ColorPicker
              format="hex"
              value={borderColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardsStyle', 'card', 'borderColor'],
                  color.toHexString()
                )
              }
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'card', 'shadow']}
            label="Shadow Style"
            tooltip="Card shadow preset"
          >
            <Select
              options={[
                { value: 'none', label: 'None' },
                { value: 'custom-shadow-1', label: 'Shadow 1' },
                { value: 'custom-shadow-2', label: 'Shadow 2' },
                { value: 'custom-shadow-3', label: 'Shadow 3' },
              ]}
              placeholder="Select shadow"
              className="w-full"
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

const ServicesCardsSettings = ({ form }) => {
  return (
    <div className="space-y-6">
      <ServicesManagement form={form} />

      <Card
        title="Text Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-6">
          <TextStylingSection
            form={form}
            fieldName="title"
            title="Title Styling"
            defaultColor="#002E61"
          />

          <TextStylingSection
            form={form}
            fieldName="description"
            title="Description Styling"
            defaultColor="#212121"
          />
        </div>
      </Card>

      <IconStylingSection form={form} />

      <CardStylingSection form={form} />
    </div>
  );
};

export default ServicesCardsSettings;
