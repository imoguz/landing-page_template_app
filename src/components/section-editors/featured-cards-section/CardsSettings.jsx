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
  Switch,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';
import { ALIGNMENT, ANIMATION_OPTIONS, FONT_WEIGHTS } from '@/utils/options';
import BackgroundColorSettings from '../common-settings/BackgroundColorSettings';
import { BOX_SHADOW_OPTIONS } from '@/utils/helpers/getBoxShadow';

const { TextArea } = Input;

const CardManagement = ({
  form,
  cardImageStates,
  onCardImageChange,
  onCardImageRemove,
}) => {
  return (
    <Card
      title="Cards Management"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Form.List name="cards">
        {(fields, { add, remove, move }) => (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((field, index) => (
              <CardItem
                key={field.key}
                field={field}
                index={index}
                form={form}
                cardImageStates={cardImageStates}
                onCardImageChange={onCardImageChange}
                onCardImageRemove={onCardImageRemove}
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
  onCardImageChange,
  onCardImageRemove,
  onMove,
  onRemove,
  totalFields,
}) => {
  const cardData = form.getFieldValue(['cards', index]) || {};
  const cardId = cardData._id || cardData.id || field.key;

  return (
    <Card
      size="small"
      title={`Card ${index + 1}`}
      className="relative group hover:border-gray-300 transition-colors tcs-card"
      extra={
        <CardActions
          index={index}
          totalFields={totalFields}
          onMove={onMove}
          onRemove={() => {
            onRemove(field.name);
            onCardImageRemove(cardId);
          }}
        />
      }
    >
      <ImageUpload
        value={cardData.image?.url || cardData.image}
        onChange={(imageState) => onCardImageChange(cardId, imageState)}
      />
      <CardField
        name={[field.name, 'title']}
        label="Title"
        placeholder="Enter card title"
      />

      <CardField
        name={[field.name, 'subtitle']}
        label="Subtitle"
        placeholder="Enter card subtitle"
      />

      <CardField
        name={[field.name, 'description']}
        label="Description"
        component={TextArea}
        componentProps={{ rows: 3, placeholder: 'Enter card description...' }}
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

const CardField = ({
  name,
  label,
  placeholder,
  component: Component = Input,
  componentProps = {},
}) => (
  <Form.Item
    name={name}
    label={label}
    className="mb-3 last:mb-0"
    labelCol={{ style: { marginLeft: 5, marginBottom: -5 } }}
  >
    <Component placeholder={placeholder} {...componentProps} />
  </Form.Item>
);

const AddCardButton = ({ onAdd }) => (
  <div className="group border border-dashed border-gray-200 hover:bg-gray-50 rounded-lg flex justify-center items-center transition-colors">
    <Button
      type="dashed"
      className="w-full h-full min-h-[300px] border-0"
      onClick={() =>
        onAdd({
          id: `card-${Date.now()}`,
          title: '',
          subtitle: '',
          description: '',
          image: null,
        })
      }
    >
      <div className="flex flex-col items-center justify-center space-y-2">
        <PlusOutlined className="text-4xl text-gray-500 group-hover:text-gray-600 transition-colors" />
        <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
          Add New Card
        </span>
      </div>
    </Button>
  </div>
);

const TextStylingSection = ({
  form,
  section,
  fieldName,
  title,
  defaultColor,
}) => {
  const color = getFormColorValue(
    form,
    ['cardsStyle', fieldName, 'color'],
    defaultColor
  );

  return (
    <div>
      <h4 className="font-medium text-blue-900 mb-3">{title}</h4>
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'fontSize']}
            label="Font Size"
            tooltip={`${section} font size (px)`}
          >
            <InputNumber
              min={8}
              max={100}
              step={1}
              className="w-full rounded-lg"
              size="large"
              addonAfter="px"
              placeholder="Enter font size"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'fontWeight']}
            label="Font Weight"
            tooltip={`${section} font weight`}
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              size="large"
              className="w-full rounded-lg"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'textAlign']}
            label="Text Align"
            tooltip={`${section} text alignment`}
          >
            <Select
              options={ALIGNMENT}
              placeholder="Select alignment"
              size="large"
              className="w-full rounded-lg"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', fieldName, 'color']}
            label="Text Color"
            tooltip={`${section} text color`}
          >
            <ColorPicker
              format="hex"
              value={color}
              size="large"
              onChange={(color) =>
                updateFormColorValue(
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

const GridSettings = ({ form }) => (
  <Card
    title="Grid & Display Settings"
    size="small"
    className="shadow-sm border-gray-200"
  >
    <div className="space-y-4">
      <Row gutter={16}>
        {['xs', 'sm', 'md', 'lg'].map((breakpoint) => (
          <Col key={breakpoint} span={6}>
            <Form.Item
              name={['gridConfig', breakpoint]}
              label={breakpoint.toUpperCase()}
              tooltip={`Columns on ${breakpoint} devices (1-24)`}
            >
              <InputNumber
                min={1}
                max={24}
                className="w-full rounded-lg"
                size="large"
                addonAfter="col"
              />
            </Form.Item>
          </Col>
        ))}
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['gridConfig', 'gutterX']}
            label="Card Horizontal Spacing"
            tooltip="Horizontal space between cards in pixels"
          >
            <InputNumber
              min={0}
              max={100}
              className="w-full rounded-lg"
              size="large"
              addonAfter="px"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['gridConfig', 'gutterY']}
            label="Card Vertical Spacing"
            tooltip="Vertical space between cards in pixels"
          >
            <InputNumber
              min={0}
              max={100}
              className="w-full rounded-lg"
              size="large"
              addonAfter="px"
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'cardsAnimationType']}
            label="Animation Style"
            tooltip="How elements appear on the page"
            className="mb-0"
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
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'boxShadow']}
            label="Card Shadow"
            tooltip="Card shadow effect"
          >
            <Select
              options={BOX_SHADOW_OPTIONS}
              placeholder="Select card-shadow"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>
      </Row>
    </div>
  </Card>
);

const NumberBadgeSettings = ({ form }) => {
  const textColor = getFormColorValue(
    form,
    ['cardsStyle', 'numberBadge', 'textColor'],
    '#ffffff'
  );

  return (
    <Card
      title="Number Badge Settings"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'numberBadge', 'showNumberBadge']}
            label="Show Number Badge"
            valuePropName="checked"
            tooltip="Display sequential numbers on cards"
            className="mb-0"
          >
            <Switch size="default" />
          </Form.Item>
        </Col>
      </Row>

      <BackgroundColorSettings
        form={form}
        basePath={['cardsStyle', 'numberBadge']}
      />

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'numberBadge', 'textColor']}
            label="Text Color"
            tooltip="Number text color"
          >
            <ColorPicker
              format="hex"
              value={textColor}
              onChange={(color) =>
                updateFormColorValue(
                  form,
                  ['cardsStyle', 'numberBadge', 'textColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'numberBadge', 'fontSize']}
            label="Font Size"
            tooltip="Number font size"
          >
            <InputNumber
              min={10}
              max={96}
              className="w-full rounded-lg"
              size="large"
              addonAfter="px"
              placeholder="20"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'numberBadge', 'fontWeight']}
            label="Font Weight"
            tooltip="Number font weight"
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              size="large"
              className="w-full rounded-lg"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardsStyle', 'numberBadge', 'padding']}
            label="Padding"
            tooltip="Badge inner spacing"
          >
            <InputNumber
              min={0}
              max={64}
              className="w-full rounded-lg"
              size="large"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

const CardsSettings = ({
  form,
  cardImageStates,
  onCardImageChange,
  onCardImageRemove,
}) => {
  return (
    <div className="space-y-5">
      <CardManagement
        form={form}
        cardImageStates={cardImageStates}
        onCardImageChange={onCardImageChange}
        onCardImageRemove={onCardImageRemove}
      />

      <Card
        title="Cards Text Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <TextStylingSection
          form={form}
          section="Title"
          fieldName="title"
          title="Title Styling"
          defaultColor="#023E8A"
        />

        <TextStylingSection
          form={form}
          section="Subtitle"
          fieldName="subtitle"
          title="Subtitle Styling"
          defaultColor="#324a6d"
        />

        <TextStylingSection
          form={form}
          section="Description"
          fieldName="description"
          title="Description Styling"
          defaultColor="#324a6d"
        />
      </Card>

      <NumberBadgeSettings form={form} />

      <GridSettings form={form} />
    </div>
  );
};

export default CardsSettings;
