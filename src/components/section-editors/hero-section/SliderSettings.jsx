// SliderSettings.jsx (güncellenmiş)
'use client';

import {
  Form,
  Button,
  Card,
  Row,
  Col,
  Switch,
  InputNumber,
  Select,
  ColorPicker,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { ANIMATION_OPTIONS, SHADOW_OPTIONS } from '@/utils/options';
import { normalizeColor } from '@/utils/helpers';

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

const CardManagement = ({
  form,
  sliderImageStates,
  onSliderImageChange,
  onSliderImageRemove,
}) => {
  return (
    <Card
      title="Slider Images Management"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Form.List name="slider">
        {(fields, { add, remove, move }) => (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((field, index) => (
              <CardItem
                key={field.key}
                field={field}
                index={index}
                form={form}
                sliderImageStates={sliderImageStates}
                onSliderImageChange={onSliderImageChange}
                onSliderImageRemove={onSliderImageRemove}
                onMove={move}
                onRemove={remove}
                totalFields={fields.length}
              />
            ))}

            <AddCardButton onAdd={add} />
          </div>
        )}
      </Form.List>
    </Card>
  );
};

const CardItem = ({
  field,
  index,
  form,
  onSliderImageChange,
  onSliderImageRemove,
  onMove,
  onRemove,
  totalFields,
}) => {
  const cardData = form.getFieldValue(['slider', index]) || {};
  const cardId = cardData._id || cardData.id || field.key;

  return (
    <Card
      size="small"
      title={`Slide ${index + 1}`}
      className="relative group hover:border-gray-300 transition-colors tcs-card"
      extra={
        <CardActions
          index={index}
          totalFields={totalFields}
          onMove={onMove}
          onRemove={() => {
            onRemove(field.name);
            onSliderImageRemove(cardId);
          }}
        />
      }
    >
      <ImageUpload
        value={cardData.image?.url || cardData.image}
        onChange={(imageState) => onSliderImageChange(cardId, imageState)}
      />
    </Card>
  );
};

const CardActions = ({ index, totalFields, onMove, onRemove }) => (
  <div className="hidden group-hover:flex items-center space-x-2">
    <Button
      size="small"
      icon={<ArrowLeftOutlined />}
      disabled={index === 0}
      onClick={() => onMove(index, index - 1)}
      className="w-12 h-8 flex items-center justify-center"
    />
    <Button
      size="small"
      icon={<ArrowRightOutlined />}
      disabled={index === totalFields - 1}
      onClick={() => onMove(index, index + 1)}
      className="w-12 h-8 flex items-center justify-center"
    />
    <Button
      danger
      size="small"
      type="text"
      icon={<DeleteOutlined />}
      onClick={onRemove}
      className="w-12 h-8 flex items-center justify-center"
    />
  </div>
);

const AddCardButton = ({ onAdd }) => (
  <div className="group border border-dashed border-gray-200 hover:bg-gray-50 rounded-lg flex justify-center items-center transition-colors">
    <Button
      type="dashed"
      className="w-full h-full min-h-[200px] border-0"
      onClick={() =>
        onAdd({
          id: `card-${Date.now()}`,
          image: null,
        })
      }
    >
      <div className="flex flex-col items-center justify-center space-y-2">
        <PlusOutlined className="text-4xl text-gray-500 group-hover:text-gray-600 transition-colors" />
        <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
          Add New Slide
        </span>
      </div>
    </Button>
  </div>
);

// Slider Settings (GridSettings yerine)
const SliderCustomizeSettings = ({ form }) => {
  const backgroundColor = getColorValue(
    form,
    ['sliderConfig', 'backgroundColor'],
    '#ffffff'
  );

  return (
    <Card
      title="Slider Settings"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name={['sliderConfig', 'autoplay']}
            label="Autoplay"
            valuePropName="checked"
            tooltip="Automatically rotate slides"
          >
            <Switch />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            name={['sliderConfig', 'autoplayDelay']}
            label="Autoplay Delay"
            tooltip="Delay between slide transitions"
          >
            <InputNumber
              min={1000}
              max={10000}
              step={500}
              className="w-full"
              addonAfter="ms"
              placeholder="3000"
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            name={['sliderConfig', 'showNavigation']}
            label="Show Navigation"
            valuePropName="checked"
            tooltip="Show next/previous buttons"
          >
            <Switch />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            name={['sliderConfig', 'showSlider']}
            label="Show Slider"
            valuePropName="checked"
            tooltip="Show slider"
          >
            <Switch />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name={['sliderConfig', 'showPagination']}
            label="Show Pagination"
            valuePropName="checked"
            tooltip="Show dots indicator"
          >
            <Switch />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name={['sliderConfig', 'borderRadius']}
            label="Border Radius"
            tooltip="Slider container corner rounding"
          >
            <InputNumber
              min={0}
              max={32}
              step={2}
              className="w-full"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name={['sliderConfig', 'shadow']}
            label="Shadow"
            tooltip="Container shadow style"
          >
            <Select
              options={SHADOW_OPTIONS}
              placeholder="Select shadow"
              size="large"
              className="w-full"
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name={['sliderConfig', 'backgroundColor']}
            label="Background Color"
            tooltip="Slider container background color"
          >
            <ColorPicker
              format="hex"
              value={backgroundColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['sliderConfig', 'backgroundColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name={['sliderConfig', 'animationType']}
            label="Animation Style"
            tooltip="How slider appears on the page"
          >
            <Select
              options={ANIMATION_OPTIONS}
              placeholder="Select animation type"
              size="large"
              className="rounded-lg"
              optionRender={({ data }) => (
                <div className="py-1">
                  <div className="font-medium">{data.label}</div>
                  <div className="text-xs text-gray-500">
                    {data.description}
                  </div>
                </div>
              )}
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

const SliderSettings = ({
  form,
  sliderImageStates,
  onSliderImageChange,
  onSliderImageRemove,
}) => {
  return (
    <div className="space-y-6">
      <CardManagement
        form={form}
        sliderImageStates={sliderImageStates}
        onSliderImageChange={onSliderImageChange}
        onSliderImageRemove={onSliderImageRemove}
      />

      <SliderCustomizeSettings form={form} />
    </div>
  );
};

export default SliderSettings;
