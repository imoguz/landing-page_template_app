// TestimonialsSettings.jsx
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
  Divider,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { normalizeColor } from '@/utils/helpers';
import { FONT_WEIGHTS, SHADOW_OPTIONS } from '@/utils/options';
import BackgroundColorSettings from '../common/BackgroundColorSettings';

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

const TestimonialsManagement = ({
  form,
  testimonialImageStates,
  onTestimonialImageChange,
  onTestimonialImageRemove,
}) => {
  return (
    <Card
      title="Testimonials Management"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Form.List name="testimonials">
        {(fields, { add, remove, move }) => (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map((field, index) => (
              <TestimonialItem
                key={field.key}
                field={field}
                index={index}
                form={form}
                testimonialImageStates={testimonialImageStates}
                onTestimonialImageChange={onTestimonialImageChange}
                onTestimonialImageRemove={onTestimonialImageRemove}
                onMove={move}
                onRemove={remove}
                totalFields={fields.length}
              />
            ))}

            <AddTestimonialButton onAdd={add} />
          </div>
        )}
      </Form.List>
    </Card>
  );
};

const TestimonialItem = ({
  field,
  index,
  form,
  onTestimonialImageChange,
  onTestimonialImageRemove,
  onMove,
  onRemove,
  totalFields,
}) => {
  const testimonialData = form.getFieldValue(['testimonials', index]) || {};
  const testimonialId = testimonialData._id || testimonialData.id || field.key;

  return (
    <Card
      size="small"
      title={`Testimonial ${index + 1}`}
      className="relative group hover:border-gray-300 transition-colors"
      extra={
        <TestimonialActions
          index={index}
          totalFields={totalFields}
          onMove={onMove}
          onRemove={() => {
            onRemove(field.name);
            onTestimonialImageRemove(testimonialId);
          }}
        />
      }
    >
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Author Image
        </label>
        <ImageUpload
          value={testimonialData.image?.url || testimonialData.image}
          onChange={(imageState) =>
            onTestimonialImageChange(testimonialId, imageState)
          }
        />
      </div>

      <TestimonialField
        name={[field.name, 'name']}
        label="Author Name"
        placeholder="Enter author name"
      />

      <TestimonialField
        name={[field.name, 'location']}
        label="Location/Company"
        placeholder="Enter location or company"
      />

      <TestimonialField
        name={[field.name, 'comment']}
        label="Testimonial Text"
        component={TextArea}
        componentProps={{ rows: 4, placeholder: 'Enter testimonial text...' }}
      />

      <Form.Item
        name={[field.name, 'rating']}
        label="Rating"
        tooltip="Rating from 1 to 5 stars"
      >
        <InputNumber
          min={1}
          max={5}
          style={{ width: '100%' }}
          placeholder="5"
        />
      </Form.Item>
    </Card>
  );
};

const TestimonialActions = ({ index, totalFields, onMove, onRemove }) => (
  <div className="hidden group-hover:flex items-center space-x-2">
    <Button
      size="small"
      icon={<ArrowLeftOutlined />}
      disabled={index === 0}
      onClick={() => onMove(index, index - 1)}
      className="w-8 h-8 flex items-center justify-center"
    />
    <Button
      size="small"
      icon={<ArrowRightOutlined />}
      disabled={index === totalFields - 1}
      onClick={() => onMove(index, index + 1)}
      className="w-8 h-8 flex items-center justify-center"
    />
    <Button
      danger
      size="small"
      type="text"
      icon={<DeleteOutlined />}
      onClick={onRemove}
      className="w-8 h-8 flex items-center justify-center"
    />
  </div>
);

const TestimonialField = ({
  name,
  label,
  placeholder,
  component: Component = Input,
  componentProps = {},
}) => (
  <Form.Item name={name} label={label} className="mb-3 last:mb-0">
    <Component placeholder={placeholder} {...componentProps} />
  </Form.Item>
);

const AddTestimonialButton = ({ onAdd }) => (
  <div className="group border border-dashed border-gray-200 hover:bg-gray-50 rounded-lg flex justify-center items-center transition-colors">
    <Button
      type="dashed"
      className="w-full h-full min-h-[400px] border-0"
      onClick={() =>
        onAdd({
          id: `testimonial-${Date.now()}`,
          name: 'John Doe',
          location: 'New York, NY',
          comment: 'Great service and excellent quality!',
          rating: 5,
          image: null,
        })
      }
    >
      <div className="flex flex-col items-center justify-center space-y-2">
        <PlusOutlined className="text-4xl text-gray-500 group-hover:text-gray-600 transition-colors" />
        <span className="text-gray-400 group-hover:text-gray-600 transition-colors">
          Add New Testimonial
        </span>
      </div>
    </Button>
  </div>
);

const QuoteIconSettings = ({ form }) => {
  const backgroundColor = getColorValue(
    form,
    ['quoteIcon', 'backgroundColor'],
    '#dbeafe'
  );
  const iconColor = getColorValue(form, ['quoteIcon', 'iconColor'], '#2563eb');

  return (
    <Card
      title="Quote Icon Settings"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['quoteIcon', 'showIcon']}
            label="Show Icon"
            valuePropName="checked"
            tooltip="Display quote icon in header"
            className="mb-0"
          >
            <Switch />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['quoteIcon', 'size']}
            label="Icon Size"
            tooltip="Icon container size in pixels"
          >
            <InputNumber
              min={32}
              max={128}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="64"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['quoteIcon', 'backgroundColor']}
            label="Background Color"
            tooltip="Icon background color"
          >
            <ColorPicker
              format="hex"
              value={backgroundColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['quoteIcon', 'backgroundColor'],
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
            name={['quoteIcon', 'iconColor']}
            label="Icon Color"
            tooltip="Quote icon color"
          >
            <ColorPicker
              format="hex"
              value={iconColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['quoteIcon', 'iconColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

const CTAButtonSettings = ({ form }) => {
  const bgFromColor = getColorValue(
    form,
    ['ctaButton', 'backgroundColorFrom'],
    '#003262'
  );
  const bgToColor = getColorValue(
    form,
    ['ctaButton', 'backgroundColorTo'],
    '#004898'
  );
  const textColor = getColorValue(form, ['ctaButton', 'textColor'], '#ffffff');

  return (
    <Card
      title="Call-to-Action Button"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['ctaButton', 'showButton']}
            label="Show Button"
            valuePropName="checked"
            tooltip="Display CTA button"
            className="mb-0"
          >
            <Switch />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['ctaButton', 'showIcon']}
            label="Show Icon"
            valuePropName="checked"
            tooltip="Display arrow icon in button"
            className="mb-0"
          >
            <Switch />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name={['ctaButton', 'text']}
        label="Button Text"
        tooltip="CTA button text"
      >
        <Input placeholder="Get a Free Quote" size="large" />
      </Form.Item>

      <Form.Item
        name={['ctaButton', 'targetSection']}
        label="Target Section"
        tooltip="Section ID to scroll to when clicked"
      >
        <Input placeholder="contact" size="large" />
      </Form.Item>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['ctaButton', 'backgroundColorFrom']}
            label="Gradient Start"
            tooltip="Button gradient start color"
          >
            <ColorPicker
              format="hex"
              value={bgFromColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['ctaButton', 'backgroundColorFrom'],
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
            name={['ctaButton', 'backgroundColorTo']}
            label="Gradient End"
            tooltip="Button gradient end color"
          >
            <ColorPicker
              format="hex"
              value={bgToColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['ctaButton', 'backgroundColorTo'],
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
            name={['ctaButton', 'textColor']}
            label="Text Color"
            tooltip="Button text color"
          >
            <ColorPicker
              format="hex"
              value={textColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['ctaButton', 'textColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['ctaButton', 'fontSize']}
            label="Font Size"
            tooltip="Button text size"
          >
            <InputNumber
              min={12}
              max={24}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['ctaButton', 'fontWeight']}
            label="Font Weight"
            tooltip="Button text weight"
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              size="large"
              className="w-full"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['ctaButton', 'width']}
            label="Button Width"
            tooltip="Button width in pixels"
          >
            <InputNumber
              min={100}
              max={400}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="224"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['ctaButton', 'height']}
            label="Button Height"
            tooltip="Button height in pixels"
          >
            <InputNumber
              min={32}
              max={80}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="42"
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name={['ctaButton', 'borderRadius']}
        label="Border Radius"
        tooltip="Button corner rounding"
      >
        <InputNumber
          min={0}
          max={999}
          className="w-full"
          size="large"
          addonAfter="px"
          placeholder="999"
        />
      </Form.Item>
    </Card>
  );
};

const SliderSettings = ({ form }) => (
  <Card
    title="Slider Settings"
    size="small"
    className="shadow-sm border-gray-200"
  >
    <Row gutter={16}>
      <Col span={6}>
        <Form.Item
          name={['sliderConfig', 'spaceBetween']}
          label="Space Between"
          tooltip="Space between slides in pixels"
        >
          <InputNumber
            min={0}
            max={100}
            className="w-full"
            size="large"
            addonAfter="px"
            placeholder="12"
          />
        </Form.Item>
      </Col>

      <Col span={6}>
        <Form.Item
          name={['sliderConfig', 'slidesPerView']}
          label="Default Slides"
          tooltip="Default number of visible slides"
        >
          <InputNumber min={1} max={6} className="w-full" placeholder="1" />
        </Form.Item>
      </Col>

      <Col span={6}>
        <Form.Item
          name={['sliderConfig', 'showPagination']}
          label="Show Pagination"
          valuePropName="checked"
          tooltip="Display slider pagination dots"
          className="mb-0"
        >
          <Switch />
        </Form.Item>
      </Col>

      <Col span={6}>
        <Form.Item
          name={['sliderConfig', 'loop']}
          label="Loop Slides"
          valuePropName="checked"
          tooltip="Enable infinite loop"
          className="mb-0"
        >
          <Switch />
        </Form.Item>
      </Col>
    </Row>

    <Row gutter={16}>
      <Col span={8}>
        <Form.Item
          name={['sliderConfig', 'autoplay', 'delay']}
          label="Autoplay Delay"
          tooltip="Delay between slides in milliseconds"
        >
          <InputNumber
            min={1000}
            max={10000}
            step={1000}
            className="w-full"
            size="large"
            addonAfter="ms"
            placeholder="5000"
          />
        </Form.Item>
      </Col>

      <Col span={8}>
        <Form.Item
          name={['sliderConfig', 'autoplay', 'disableOnInteraction']}
          label="Disable on Interaction"
          valuePropName="checked"
          tooltip="Pause autoplay on user interaction"
          className="mb-0"
        >
          <Switch />
        </Form.Item>
      </Col>

      <Col span={8}>
        <Form.Item
          name={['sliderConfig', 'autoplay', 'pauseOnMouseEnter']}
          label="Pause on Hover"
          valuePropName="checked"
          tooltip="Pause autoplay when mouse hovers"
          className="mb-0"
        >
          <Switch />
        </Form.Item>
      </Col>
    </Row>

    <Divider orientation="left">Breakpoints</Divider>

    <Row gutter={16}>
      <Col span={6}>
        <Form.Item
          name={['sliderConfig', 'breakpoints', '640', 'slidesPerView']}
          label="640px (sm)"
          tooltip="Slides on small screens"
        >
          <InputNumber min={1} max={6} className="w-full" placeholder="1" />
        </Form.Item>
      </Col>

      <Col span={6}>
        <Form.Item
          name={['sliderConfig', 'breakpoints', '768', 'slidesPerView']}
          label="768px (md)"
          tooltip="Slides on medium screens"
        >
          <InputNumber min={1} max={6} className="w-full" placeholder="2" />
        </Form.Item>
      </Col>

      <Col span={6}>
        <Form.Item
          name={['sliderConfig', 'breakpoints', '1024', 'slidesPerView']}
          label="1024px (lg)"
          tooltip="Slides on large screens"
        >
          <InputNumber min={1} max={6} className="w-full" placeholder="3" />
        </Form.Item>
      </Col>
    </Row>
  </Card>
);

const CardStyleSettings = ({ form }) => {
  const cardBgColor = getColorValue(
    form,
    ['cardStyle', 'backgroundColor'],
    '#ffffff'
  );
  const cardTextColor = getColorValue(
    form,
    ['cardStyle', 'textColor'],
    '#374151'
  );
  const ratingActiveColor = getColorValue(
    form,
    ['cardStyle', 'rating', 'activeColor'],
    '#fbbf24'
  );
  const ratingInactiveColor = getColorValue(
    form,
    ['cardStyle', 'rating', 'inactiveColor'],
    '#d1d5db'
  );
  const quoteIconColor = getColorValue(
    form,
    ['cardStyle', 'quoteIcon', 'color'],
    '#dbeafe'
  );
  const authorNameColor = getColorValue(
    form,
    ['cardStyle', 'author', 'name', 'color'],
    '#111827'
  );
  const authorLocationColor = getColorValue(
    form,
    ['cardStyle', 'author', 'location', 'color'],
    '#6b7280'
  );
  const commentColor = getColorValue(
    form,
    ['cardStyle', 'comment', 'color'],
    '#374151'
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
            name={['cardStyle', 'backgroundColor']}
            label="Card Background"
            tooltip="Card background color"
          >
            <ColorPicker
              format="hex"
              value={cardBgColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'backgroundColor'],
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
            name={['cardStyle', 'textColor']}
            label="Card Text Color"
            tooltip="Default card text color"
          >
            <ColorPicker
              format="hex"
              value={cardTextColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'textColor'],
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
            name={['cardStyle', 'borderRadius']}
            label="Border Radius"
            tooltip="Card corner rounding"
          >
            <InputNumber
              min={0}
              max={32}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'shadow']}
            label="Shadow Style"
            tooltip="Card shadow effect"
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
        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'paddingX']}
            label="Padding Horizontal"
            tooltip="Left and right padding"
          >
            <InputNumber
              min={0}
              max={48}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="24"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'paddingY']}
            label="Padding Vertical"
            tooltip="Top and bottom padding"
          >
            <InputNumber
              min={0}
              max={48}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="20"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'hoverEffect']}
            label="Hover Effect"
            valuePropName="checked"
            tooltip="Enable hover animation"
            className="mb-0"
          >
            <Switch />
          </Form.Item>
        </Col>
      </Row>

      <Divider orientation="left">Rating Stars</Divider>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'rating', 'activeColor']}
            label="Active Star Color"
            tooltip="Filled star color"
          >
            <ColorPicker
              format="hex"
              value={ratingActiveColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'rating', 'activeColor'],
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
            name={['cardStyle', 'rating', 'inactiveColor']}
            label="Inactive Star Color"
            tooltip="Empty star color"
          >
            <ColorPicker
              format="hex"
              value={ratingInactiveColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'rating', 'inactiveColor'],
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
            name={['cardStyle', 'rating', 'size']}
            label="Star Size"
            tooltip="Star icon size"
          >
            <InputNumber
              min={12}
              max={32}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="20"
            />
          </Form.Item>
        </Col>
      </Row>

      <Divider orientation="left">Quote Icon in Card</Divider>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'quoteIcon', 'color']}
            label="Quote Icon Color"
            tooltip="Quote icon color in card"
          >
            <ColorPicker
              format="hex"
              value={quoteIconColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'quoteIcon', 'color'],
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
            name={['cardStyle', 'quoteIcon', 'size']}
            label="Quote Icon Size"
            tooltip="Quote icon size in card"
          >
            <InputNumber
              min={16}
              max={32}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="24"
            />
          </Form.Item>
        </Col>
      </Row>

      <Divider orientation="left">Author Section</Divider>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'author', 'name', 'color']}
            label="Author Name Color"
            tooltip="Author name text color"
          >
            <ColorPicker
              format="hex"
              value={authorNameColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'author', 'name', 'color'],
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
            name={['cardStyle', 'author', 'name', 'fontSize']}
            label="Author Name Size"
            tooltip="Author name font size"
          >
            <InputNumber
              min={12}
              max={24}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'author', 'name', 'fontWeight']}
            label="Author Name Weight"
            tooltip="Author name font weight"
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              size="large"
              className="w-full"
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'author', 'location', 'color']}
            label="Location Color"
            tooltip="Location text color"
          >
            <ColorPicker
              format="hex"
              value={authorLocationColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'author', 'location', 'color'],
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
            name={['cardStyle', 'author', 'location', 'fontSize']}
            label="Location Size"
            tooltip="Location font size"
          >
            <InputNumber
              min={10}
              max={18}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="14"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'author', 'location', 'fontWeight']}
            label="Location Weight"
            tooltip="Location font weight"
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              size="large"
              className="w-full"
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'author', 'image', 'size']}
            label="Author Image Size"
            tooltip="Author image dimensions"
          >
            <InputNumber
              min={32}
              max={96}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="48"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'author', 'image', 'borderRadius']}
            label="Image Border Radius"
            tooltip="Author image corner rounding"
          >
            <InputNumber
              min={0}
              max={999}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="999"
            />
          </Form.Item>
        </Col>
      </Row>

      <Divider orientation="left">Comment Text</Divider>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'comment', 'color']}
            label="Comment Color"
            tooltip="Testimonial text color"
          >
            <ColorPicker
              format="hex"
              value={commentColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['cardStyle', 'comment', 'color'],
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
            name={['cardStyle', 'comment', 'fontSize']}
            label="Comment Size"
            tooltip="Testimonial text size"
          >
            <InputNumber
              min={10}
              max={18}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="14"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'comment', 'fontWeight']}
            label="Comment Weight"
            tooltip="Testimonial text weight"
          >
            <Select
              options={FONT_WEIGHTS}
              placeholder="Select weight"
              size="large"
              className="w-full"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['cardStyle', 'comment', 'maxLines']}
            label="Max Lines"
            tooltip="Maximum number of text lines"
          >
            <InputNumber min={1} max={10} className="w-full" placeholder="3" />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name={['cardStyle', 'comment', 'lineHeight']}
        label="Line Height"
        tooltip="Text line height"
      >
        <InputNumber
          min={1}
          max={2}
          step={0.1}
          className="w-full"
          placeholder="1.5"
        />
      </Form.Item>
    </Card>
  );
};

const TestimonialsSettings = ({
  form,
  testimonialImageStates,
  onTestimonialImageChange,
  onTestimonialImageRemove,
}) => {
  return (
    <div className="space-y-6">
      <QuoteIconSettings form={form} />

      <CTAButtonSettings form={form} />

      <TestimonialsManagement
        form={form}
        testimonialImageStates={testimonialImageStates}
        onTestimonialImageChange={onTestimonialImageChange}
        onTestimonialImageRemove={onTestimonialImageRemove}
      />

      <CardStyleSettings form={form} />

      <SliderSettings form={form} />
    </div>
  );
};

export default TestimonialsSettings;
