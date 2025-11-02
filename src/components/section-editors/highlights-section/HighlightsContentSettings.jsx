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
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';
import { ALIGNMENT, FONT_WEIGHTS } from '@/utils/options';

const { TextArea } = Input;

const HighlightsContentSettings = ({
  form,
  imageStates,
  onImageChange,
  onImageRemove,
}) => {
  // Color values
  const accordionActiveColor = getFormColorValue(
    form,
    ['accordion', 'activeColor'],
    '#ff4d4f'
  );
  const accordionInactiveColor = getFormColorValue(
    form,
    ['accordion', 'inactiveColor'],
    '#023168'
  );
  const panelBgColor = getFormColorValue(
    form,
    ['accordion', 'panelStyle', 'backgroundColor'],
    '#f8f8f8e4'
  );
  const panelBorderColor = getFormColorValue(
    form,
    ['accordion', 'panelStyle', 'borderColor'],
    '#e5e7eb'
  );

  return (
    <div className="space-y-5">
      {/* Layout Selection */}
      <Card title="Layout" size="small" className="shadow-sm border-gray-200">
        <Form.Item
          name="sectionLayout"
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

      {/* Accordion Settings */}
      <Card
        title="Accordion Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <AccordionItemsManagement form={form} />

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['accordion', 'activeColor']}
              label="Active Text Color"
              tooltip="Color when accordion item is active"
            >
              <ColorPicker
                format="hex"
                value={accordionActiveColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'activeColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'inactiveColor']}
              label="Inactive Text Color"
              tooltip="Color when accordion item is inactive"
            >
              <ColorPicker
                format="hex"
                value={accordionInactiveColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'inactiveColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'textSize']}
              label="Text Size"
              tooltip="Accordion text font size"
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

          <Col span={6}>
            <Form.Item
              name={['accordion', 'fontWeight']}
              label="Font Weight"
              tooltip="Accordion text font weight"
            >
              <Select
                options={FONT_WEIGHTS}
                placeholder="Select weight"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'backgroundColor']}
              label="Panel Background"
              tooltip="Accordion panel background color"
            >
              <ColorPicker
                format="hex"
                value={panelBgColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'panelStyle', 'backgroundColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'borderColor']}
              label="Panel Border Color"
              tooltip="Accordion panel border color"
            >
              <ColorPicker
                format="hex"
                value={panelBorderColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'panelStyle', 'borderColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'borderRadius']}
              label="Panel Border Radius"
              tooltip="Accordion panel corner rounding"
            >
              <InputNumber
                min={0}
                max={16}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="4"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'padding']}
              label="Panel Padding"
              tooltip="Accordion panel inner spacing"
            >
              <InputNumber
                min={8}
                max={32}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="16"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Image Gallery Management - FEATURED CARDS PATTERN */}
      <Card
        title="Image Gallery"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name="images">
          {(fields, { add, remove, move }) => (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fields.map((field, index) => {
                const imageData = form.getFieldValue(['images', index]) || {};
                const imageId =
                  imageData._id || imageData.id || `image-${index}`;

                return (
                  <Card
                    key={field.key}
                    size="small"
                    title={`Image ${index + 1}`}
                    className="relative group hover:border-gray-300 transition-colors"
                    extra={
                      <div className="hidden group-hover:flex items-center space-x-1">
                        <Button
                          size="small"
                          icon={<ArrowLeftOutlined />}
                          disabled={index === 0}
                          onClick={() => move(index, index - 1)}
                          className="w-8 h-6 flex items-center justify-center"
                        />
                        <Button
                          size="small"
                          icon={<ArrowRightOutlined />}
                          disabled={index === fields.length - 1}
                          onClick={() => move(index, index + 1)}
                          className="w-8 h-6 flex items-center justify-center"
                        />
                        <Button
                          danger
                          size="small"
                          type="text"
                          icon={<DeleteOutlined />}
                          onClick={() => {
                            remove(field.name);
                            onImageRemove(imageId);
                          }}
                          className="w-8 h-6 flex items-center justify-center"
                        />
                      </div>
                    }
                  >
                    <div className="mb-3">
                      <ImageUpload
                        value={imageData.image?.url || imageData.image}
                        onChange={(imageState) =>
                          onImageChange(imageId, imageState)
                        }
                      />
                    </div>

                    <Form.Item
                      name={[field.name, 'title']}
                      label="Title"
                      className="mb-2"
                      labelCol={{ style: { marginLeft: 5, marginBottom: -5 } }}
                    >
                      <Input
                        placeholder="Image title"
                        size="small"
                        className="rounded"
                      />
                    </Form.Item>

                    <Form.Item
                      name={[field.name, 'description']}
                      label="Description"
                      className="mb-0"
                      labelCol={{ style: { marginLeft: 5, marginBottom: -5 } }}
                    >
                      <TextArea
                        rows={2}
                        placeholder="Image description"
                        size="small"
                        className="rounded"
                      />
                    </Form.Item>
                  </Card>
                );
              })}

              <div className="group border border-dashed border-gray-200 hover:bg-gray-50 rounded-lg flex justify-center items-center transition-colors min-h-[300px]">
                <Button
                  type="dashed"
                  className="w-full h-full border-0"
                  onClick={() =>
                    add({
                      id: `image-${Date.now()}`,
                      _id: `image-${Date.now()}`,
                      image: null,
                      title: '',
                      description: '',
                    })
                  }
                >
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <PlusOutlined className="text-3xl text-gray-500 group-hover:text-gray-600 transition-colors" />
                    <span className="text-gray-400 group-hover:text-gray-600 transition-colors text-sm">
                      Add New Image
                    </span>
                  </div>
                </Button>
              </div>
            </div>
          )}
        </Form.List>
      </Card>

      {/* Image Grid Settings */}
      <Card
        title="Image Grid Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['imageGrid', 'columns']}
              label="Grid Columns"
              tooltip="Number of columns in the image grid"
            >
              <InputNumber
                min={1}
                max={6}
                step={1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="cols"
                placeholder="2"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['imageGrid', 'gap']}
              label="Grid Gap"
              tooltip="Space between images in pixels"
            >
              <InputNumber
                min={0}
                max={32}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="16"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['imageGrid', 'aspectRatio']}
              label="Aspect Ratio"
              tooltip="Image aspect ratio"
            >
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
              tooltip="Allow image preview on click"
              className="mb-0"
            >
              <Switch size="default" />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

// Accordion Items Management
const AccordionItemsManagement = ({ form }) => {
  return (
    <Form.List name={['accordion', 'items']}>
      {(fields, { add, remove, move }) => (
        <div className="space-y-4 mb-4">
          {fields.map((field, index) => (
            <Card
              key={field.key}
              size="small"
              title={`Accordion Item ${index + 1}`}
              className="border-gray-200 group"
              extra={
                <div className="flex space-x-1">
                  <Button
                    size="small"
                    icon={<ArrowUpOutlined />}
                    disabled={index === 0}
                    onClick={() => move(index, index - 1)}
                    className="w-8 h-6 flex items-center justify-center"
                  />
                  <Button
                    size="small"
                    icon={<ArrowDownOutlined />}
                    disabled={index === fields.length - 1}
                    onClick={() => move(index, index + 1)}
                    className="w-8 h-6 flex items-center justify-center"
                  />
                  <Button
                    danger
                    size="small"
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => remove(field.name)}
                    className="w-8 h-6 flex items-center justify-center"
                  />
                </div>
              }
            >
              <Form.Item name={[field.name, 'key']} hidden>
                <Input />
              </Form.Item>

              <Form.Item
                name={[field.name, 'label']}
                label="Title"
                rules={[{ required: true, message: 'Please enter title' }]}
                className="mb-3"
              >
                <Input
                  placeholder="Enter accordion item title"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>

              <Form.Item
                name={[field.name, 'content']}
                label="Content"
                rules={[{ required: true, message: 'Please enter content' }]}
                className="mb-0"
              >
                <TextArea
                  rows={4}
                  placeholder="Enter accordion item content"
                  size="large"
                  className="rounded-lg"
                />
              </Form.Item>
            </Card>
          ))}

          <Button
            type="dashed"
            onClick={() =>
              add({
                key: `item-${Date.now()}`,
                label: 'New Accordion Item',
                content: 'Enter your content here...',
              })
            }
            block
            icon={<PlusOutlined />}
            size="large"
            className="rounded-lg h-12"
          >
            Add Accordion Item
          </Button>
        </div>
      )}
    </Form.List>
  );
};

export default HighlightsContentSettings;
