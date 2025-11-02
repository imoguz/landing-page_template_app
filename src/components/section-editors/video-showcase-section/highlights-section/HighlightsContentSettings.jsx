'use client';

import {
  Card,
  Form,
  Input,
  Switch,
  ColorPicker,
  InputNumber,
  Row,
  Col,
  Select,
  Button,
  Collapse,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { normalizeColor } from '@/utils/helpers';
import { ALIGNMENT, FONT_WEIGHTS } from '@/utils/options';

const { TextArea } = Input;

const HighlightsContentSettings = ({
  form,
  imageStates,
  onImageChange,
  onImageRemove,
}) => {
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

  // Highlight Box Settings
  const highlightBoxColor = getColorValue(
    ['highlightBox', 'backgroundColor'],
    '#ffffff'
  );
  const highlightBoxTextColor = getColorValue(
    ['highlightBox', 'textColor'],
    '#023047'
  );

  // Accordion Settings
  const accordionActiveColor = getColorValue(
    ['accordion', 'activeColor'],
    '#ff4d4f'
  );
  const accordionInactiveColor = getColorValue(
    ['accordion', 'inactiveColor'],
    '#023168'
  );
  const panelBgColor = getColorValue(
    ['accordion', 'panelStyle', 'backgroundColor'],
    '#f8f8f8e4'
  );
  const panelBorderColor = getColorValue(
    ['accordion', 'panelStyle', 'borderColor'],
    '#e5e7eb'
  );

  return (
    <div className="space-y-6">
      {/* Layout Selection */}
      <Card title="Layout" size="small" className="shadow-sm border-gray-200">
        <Form.Item
          name="layout"
          label="Section Layout"
          tooltip="Choose how to arrange accordion and image grid"
        >
          <Select
            options={[
              {
                label: 'Accordion Left - Images Right',
                value: 'accordion-left',
              },
              {
                label: 'Accordion Right - Images Left',
                value: 'accordion-right',
              },
              { label: 'Accordion Only', value: 'accordion-only' },
              { label: 'Images Only', value: 'images-only' },
            ]}
            size="large"
            className="rounded-lg"
          />
        </Form.Item>
      </Card>

      {/* Highlight Box Settings */}
      <Card
        title="Highlight Box"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['highlightBox', 'showHighlight']}
          label="Show Highlight Box"
          valuePropName="checked"
          tooltip="Toggle to show or hide the highlight box"
        >
          <Switch />
        </Form.Item>

        <Form.Item
          name={['highlightBox', 'content']}
          label="Highlight Content"
          tooltip="Main highlight text content"
        >
          <TextArea
            rows={4}
            placeholder="Enter your highlight content here..."
            size="large"
            className="rounded-lg"
          />
        </Form.Item>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['highlightBox', 'backgroundColor']}
              label="Background Color"
            >
              <ColorPicker
                format="hex"
                value={highlightBoxColor}
                onChange={(color) =>
                  updateFormValue(
                    ['highlightBox', 'backgroundColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item name={['highlightBox', 'textColor']} label="Text Color">
              <ColorPicker
                format="hex"
                value={highlightBoxTextColor}
                onChange={(color) =>
                  updateFormValue(
                    ['highlightBox', 'textColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item name={['highlightBox', 'alignment']} label="Alignment">
              <Select
                options={ALIGNMENT}
                placeholder="Select alignment"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['highlightBox', 'borderRadius']}
              label="Border Radius"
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
              name={['highlightBox', 'paddingX']}
              label="Padding Horizontal"
            >
              <InputNumber
                min={0}
                max={48}
                step={4}
                className="w-full"
                size="large"
                addonAfter="px"
                placeholder="24"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['highlightBox', 'paddingY']}
              label="Padding Vertical"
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

          <Col span={6}>
            <Form.Item name={['highlightBox', 'maxWidth']} label="Max Width">
              <InputNumber
                min={400}
                max={1200}
                step={50}
                className="w-full"
                size="large"
                addonAfter="px"
                placeholder="Auto"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Accordion Settings */}
      <Card
        title="Accordion"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <AccordionItemsManagement form={form} />

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['accordion', 'activeColor']}
              label="Active Text Color"
            >
              <ColorPicker
                format="hex"
                value={accordionActiveColor}
                onChange={(color) =>
                  updateFormValue(
                    ['accordion', 'activeColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'inactiveColor']}
              label="Inactive Text Color"
            >
              <ColorPicker
                format="hex"
                value={accordionInactiveColor}
                onChange={(color) =>
                  updateFormValue(
                    ['accordion', 'inactiveColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name={['accordion', 'textSize']} label="Text Size">
              <InputNumber
                min={12}
                max={24}
                step={1}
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
              name={['accordion', 'panelStyle', 'backgroundColor']}
              label="Panel Background"
            >
              <ColorPicker
                format="hex"
                value={panelBgColor}
                onChange={(color) =>
                  updateFormValue(
                    ['accordion', 'panelStyle', 'backgroundColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'borderColor']}
              label="Panel Border Color"
            >
              <ColorPicker
                format="hex"
                value={panelBorderColor}
                onChange={(color) =>
                  updateFormValue(
                    ['accordion', 'panelStyle', 'borderColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'borderRadius']}
              label="Panel Border Radius"
            >
              <InputNumber
                min={0}
                max={16}
                step={2}
                className="w-full"
                size="large"
                addonAfter="px"
                placeholder="4"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Image Grid Settings */}
      <Card
        title="Image Grid"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <ImageGridManagement
          form={form}
          imageStates={imageStates}
          onImageChange={onImageChange}
          onImageRemove={onImageRemove}
        />

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item name={['imageGrid', 'columns']} label="Grid Columns">
              <InputNumber
                min={1}
                max={6}
                step={1}
                className="w-full"
                size="large"
                addonAfter="cols"
                placeholder="2"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name={['imageGrid', 'gap']} label="Grid Gap">
              <InputNumber
                min={0}
                max={32}
                step={4}
                className="w-full"
                size="large"
                addonAfter="px"
                placeholder="16"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name={['imageGrid', 'aspectRatio']} label="Aspect Ratio">
              <Select
                options={[
                  { label: '1:1', value: '1/1' },
                  { label: '3:4', value: '3/4' },
                  { label: '4:3', value: '4/3' },
                  { label: '16:9', value: '16/9' },
                ]}
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['imageGrid', 'enablePreview']}
              label="Enable Image Preview"
              valuePropName="checked"
            >
              <Switch />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

// Accordion Items Management Component
const AccordionItemsManagement = ({ form }) => {
  return (
    <Form.List name={['accordion', 'items']}>
      {(fields, { add, remove, move }) => (
        <div className="space-y-4">
          {fields.map((field, index) => (
            <Card
              key={field.key}
              size="small"
              title={`Accordion Item ${index + 1}`}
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
              <Form.Item name={[field.name, 'key']} label="Key" hidden>
                <Input />
              </Form.Item>

              <Form.Item
                name={[field.name, 'label']}
                label="Title"
                rules={[{ required: true, message: 'Please enter title' }]}
              >
                <Input placeholder="Enter accordion item title" />
              </Form.Item>

              <Form.Item
                name={[field.name, 'content']}
                label="Content"
                rules={[{ required: true, message: 'Please enter content' }]}
              >
                <TextArea rows={3} placeholder="Enter accordion item content" />
              </Form.Item>
            </Card>
          ))}

          <Button
            type="dashed"
            onClick={() =>
              add({
                key: `item-${Date.now()}`,
                label: 'New Accordion Item',
                content: 'Item content...',
              })
            }
            block
            icon={<PlusOutlined />}
          >
            Add Accordion Item
          </Button>
        </div>
      )}
    </Form.List>
  );
};

// Image Grid Management Component
const ImageGridManagement = ({
  form,
  imageStates,
  onImageChange,
  onImageRemove,
}) => {
  return (
    <Form.List name={['imageGrid', 'images']}>
      {(fields, { add, remove }) => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {fields.map((field, index) => {
            const imageData =
              form.getFieldValue(['imageGrid', 'images', index]) || {};
            const imageId = imageData.id || field.key;

            return (
              <Card
                key={field.key}
                size="small"
                title={`Image ${index + 1}`}
                extra={
                  <Button
                    danger
                    size="small"
                    icon={<DeleteOutlined />}
                    onClick={() => {
                      remove(field.name);
                      onImageRemove(imageId);
                    }}
                  />
                }
              >
                <Form.Item name={[field.name, 'id']} hidden>
                  <Input />
                </Form.Item>

                <Form.Item name={[field.name, 'alt']} label="Alt Text">
                  <Input placeholder="Image description" />
                </Form.Item>

                <ImageUpload
                  value={imageData.src}
                  onChange={(imageState) => onImageChange(imageId, imageState)}
                />
              </Card>
            );
          })}

          <div className="border border-dashed border-gray-300 rounded-lg flex justify-center items-center min-h-[200px]">
            <Button
              type="dashed"
              onClick={() =>
                add({
                  id: `img-${Date.now()}`,
                  src: '',
                  alt: 'New image',
                })
              }
              icon={<PlusOutlined />}
              size="large"
            >
              Add Image
            </Button>
          </div>
        </div>
      )}
    </Form.List>
  );
};

export default HighlightsContentSettings;
