// StatisticsSettings.jsx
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
import { normalizeColor } from '@/utils/helpers';
import { FONT_WEIGHTS, LAYOUT_OPTIONS } from '@/utils/options';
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

// Logo Settings
const LogoSettings = ({ form }) => {
  const borderColor = getColorValue(form, ['logo', 'borderColor'], '#ffffff');
  const backgroundColor = getColorValue(
    form,
    ['logo', 'backgroundColor'],
    'rgba(255, 255, 255, 0.1)'
  );
  const hoverBorderColor = getColorValue(
    form,
    ['logo', 'hoverBorderColor'],
    '#FADD2E'
  );
  const hoverBackgroundColor = getColorValue(
    form,
    ['logo', 'hoverBackgroundColor'],
    'rgba(255, 255, 255, 0.2)'
  );

  return (
    <Card
      title="Logo Settings"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['logo', 'showLogo']}
            label="Show Logo"
            valuePropName="checked"
            tooltip="Toggle to show or hide the logo"
            className="mb-0"
          >
            <Switch />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['logo', 'maxWidth']}
            label="Logo Max Width"
            tooltip="Maximum width of the logo in pixels"
          >
            <InputNumber
              min={100}
              max={400}
              step={10}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="240"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['logo', 'borderRadius']}
            label="Border Radius"
            tooltip="Logo container corner rounding"
          >
            <InputNumber
              min={0}
              max={24}
              step={2}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="12"
            />
          </Form.Item>
        </Col>

        <Col span={6}>
          <Form.Item
            name={['logo', 'padding']}
            label="Padding"
            tooltip="Logo container inner spacing"
          >
            <InputNumber
              min={0}
              max={48}
              step={4}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['logo', 'borderColor']}
            label="Border Color"
            tooltip="Logo container border color"
          >
            <ColorPicker
              format="hex"
              value={borderColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['logo', 'borderColor'],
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
            name={['logo', 'backgroundColor']}
            label="Background Color"
            tooltip="Logo container background color"
          >
            <ColorPicker
              format="hex"
              value={backgroundColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['logo', 'backgroundColor'],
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
            name={['logo', 'hoverBorderColor']}
            label="Hover Border Color"
            tooltip="Logo container border color on hover"
          >
            <ColorPicker
              format="hex"
              value={hoverBorderColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['logo', 'hoverBorderColor'],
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
            name={['logo', 'hoverBackgroundColor']}
            label="Hover Background Color"
            tooltip="Logo container background color on hover"
          >
            <ColorPicker
              format="hex"
              value={hoverBackgroundColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['logo', 'hoverBackgroundColor'],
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
        <Col span={12}>
          <Form.Item
            name={['logo', 'linkUrl']}
            label="Logo Link URL"
            tooltip="URL when clicking on the logo"
          >
            <Input
              placeholder="#request-information"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>

        <Col span={12}>
          <Form.Item
            name={['logo', 'alignment']}
            label="Logo Alignment"
            tooltip="Logo alignment within its container"
          >
            <Select
              options={[
                { value: 'center', label: 'Center' },
                { value: 'start', label: 'Start' },
                { value: 'end', label: 'End' },
              ]}
              placeholder="Select alignment"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

// Statistics Items Management
const StatisticsManagement = ({ form }) => {
  return (
    <Card
      title="Statistics Items"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Form.List name={['statistics', 'items']}>
        {(fields, { add, remove, move }) => (
          <div className="space-y-4">
            {fields.map((field, index) => (
              <Card
                key={field.key}
                size="small"
                title={`Statistic ${index + 1}`}
                className="relative group"
                extra={
                  <div className="flex items-center space-x-2">
                    <Button
                      size="small"
                      icon={<ArrowLeftOutlined />}
                      disabled={index === 0}
                      onClick={() => move(index, index - 1)}
                    />
                    <Button
                      size="small"
                      icon={<ArrowRightOutlined />}
                      disabled={index === fields.length - 1}
                      onClick={() => move(index, index + 1)}
                    />
                    <Button
                      danger
                      size="small"
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => remove(field.name)}
                    />
                  </div>
                }
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name={[field.name, 'value']}
                      label="Value"
                      tooltip="The main statistic value (e.g., 98%, 24:1)"
                    >
                      <Input
                        placeholder="98%"
                        size="large"
                        className="rounded-lg"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={[field.name, 'label']}
                      label="Label"
                      tooltip="Description of the statistic"
                    >
                      <Input
                        placeholder="Graduation Rate"
                        size="large"
                        className="rounded-lg"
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
                  value: 'New Value',
                  label: 'New Label',
                  id: `stat-${Date.now()}`,
                })
              }
              block
              icon={<PlusOutlined />}
              size="large"
            >
              Add Statistic
            </Button>
          </div>
        )}
      </Form.List>
    </Card>
  );
};

// Statistics Styling
const StatisticsStyling = ({ form }) => {
  const valueColor = getColorValue(
    form,
    ['statistics', 'valueColor'],
    '#FADD2E'
  );
  const labelColor = getColorValue(
    form,
    ['statistics', 'labelColor'],
    'rgba(255, 255, 255, 0.9)'
  );
  const cardBackgroundColor = getColorValue(
    form,
    ['statistics', 'cardBackgroundColor'],
    'rgba(255, 255, 255, 0.1)'
  );
  const cardBorderColor = getColorValue(
    form,
    ['statistics', 'cardBorderColor'],
    'rgba(255, 255, 255, 0.1)'
  );
  const cardHoverBackgroundColor = getColorValue(
    form,
    ['statistics', 'cardHoverBackgroundColor'],
    'rgba(255, 255, 255, 0.2)'
  );
  const cardHoverBorderColor = getColorValue(
    form,
    ['statistics', 'cardHoverBorderColor'],
    '#FADD2E'
  );

  return (
    <Card
      title="Statistics Styling"
      size="small"
      className="shadow-sm border-gray-200"
    >
      {/* Value Styling */}
      <h4 className="font-medium text-gray-700 mb-4">Value Styling</h4>
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['statistics', 'valueFontSize']}
            label="Font Size"
            tooltip="Value font size in pixels"
          >
            <InputNumber
              min={16}
              max={64}
              step={2}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="32"
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            name={['statistics', 'valueFontWeight']}
            label="Font Weight"
            tooltip="Value font weight"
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
            name={['statistics', 'valueColor']}
            label="Text Color"
            tooltip="Value text color"
          >
            <ColorPicker
              format="hex"
              value={valueColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['statistics', 'valueColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      {/* Label Styling */}
      <h4 className="font-medium text-gray-700 mb-4 mt-6">Label Styling</h4>
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['statistics', 'labelFontSize']}
            label="Font Size"
            tooltip="Label font size in pixels"
          >
            <InputNumber
              min={10}
              max={24}
              step={1}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="14"
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            name={['statistics', 'labelFontWeight']}
            label="Font Weight"
            tooltip="Label font weight"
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
            name={['statistics', 'labelColor']}
            label="Text Color"
            tooltip="Label text color"
          >
            <ColorPicker
              format="hex"
              value={labelColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['statistics', 'labelColor'],
                  color.toHexString()
                )
              }
              size="large"
              showText={(color) => <span>Hex Code: {color.toHexString()}</span>}
            />
          </Form.Item>
        </Col>
      </Row>

      {/* Card Styling */}
      <h4 className="font-medium text-gray-700 mb-4 mt-6">Card Styling</h4>
      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['statistics', 'cardBorderRadius']}
            label="Border Radius"
            tooltip="Card corner rounding"
          >
            <InputNumber
              min={0}
              max={24}
              step={2}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="12"
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            name={['statistics', 'cardPadding']}
            label="Padding"
            tooltip="Card inner spacing"
          >
            <InputNumber
              min={8}
              max={48}
              step={4}
              className="w-full"
              size="large"
              addonAfter="px"
              placeholder="16"
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={6}>
          <Form.Item
            name={['statistics', 'cardBackgroundColor']}
            label="Background Color"
            tooltip="Card background color"
          >
            <ColorPicker
              format="hex"
              value={cardBackgroundColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['statistics', 'cardBackgroundColor'],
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
            name={['statistics', 'cardBorderColor']}
            label="Border Color"
            tooltip="Card border color"
          >
            <ColorPicker
              format="hex"
              value={cardBorderColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['statistics', 'cardBorderColor'],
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
            name={['statistics', 'cardHoverBackgroundColor']}
            label="Hover Background"
            tooltip="Card background color on hover"
          >
            <ColorPicker
              format="hex"
              value={cardHoverBackgroundColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['statistics', 'cardHoverBackgroundColor'],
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
            name={['statistics', 'cardHoverBorderColor']}
            label="Hover Border"
            tooltip="Card border color on hover"
          >
            <ColorPicker
              format="hex"
              value={cardHoverBorderColor}
              onChange={(color) =>
                updateFormValue(
                  form,
                  ['statistics', 'cardHoverBorderColor'],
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
        <Col span={12}>
          <Form.Item
            name={['statistics', 'linkUrl']}
            label="Card Link URL"
            tooltip="URL when clicking on statistic cards"
          >
            <Input
              placeholder="#request-information"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

// Grid Settings
const GridSettings = ({ form }) => (
  <Card
    title="Grid Settings"
    size="small"
    className="shadow-sm border-gray-200"
  >
    <div className="space-y-4">
      <Row gutter={16}>
        {['xs', 'sm', 'md', 'lg'].map((breakpoint) => (
          <Col key={breakpoint} span={6}>
            <Form.Item
              name={['statistics', 'gridConfig', breakpoint]}
              label={breakpoint.toUpperCase()}
              tooltip={`Columns on ${breakpoint} devices (1-24)`}
            >
              <InputNumber
                min={1}
                max={24}
                className="w-full"
                size="large"
                addonAfter="col"
              />
            </Form.Item>
          </Col>
        ))}
      </Row>

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name={['statistics', 'gridConfig', 'gutterX']}
            label="Horizontal Spacing"
            tooltip="Horizontal space between cards in pixels"
          >
            <InputNumber
              min={0}
              max={100}
              className="w-full"
              size="large"
              addonAfter="px"
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            name={['statistics', 'gridConfig', 'gutterY']}
            label="Vertical Spacing"
            tooltip="Vertical space between cards in pixels"
          >
            <InputNumber
              min={0}
              max={100}
              className="w-full"
              size="large"
              addonAfter="px"
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            name="layout"
            label="Layout"
            tooltip="Overall section layout"
          >
            <Select
              options={LAYOUT_OPTIONS}
              placeholder="Select layout"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>
      </Row>
    </div>
  </Card>
);

const StatisticsSettings = ({ form }) => {
  return (
    <div className="space-y-6">
      <LogoSettings form={form} />

      <StatisticsManagement form={form} />

      <StatisticsStyling form={form} />

      <GridSettings form={form} />
    </div>
  );
};

export default StatisticsSettings;
