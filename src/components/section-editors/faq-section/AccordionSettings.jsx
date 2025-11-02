'use client';

import {
  Card,
  Form,
  Input,
  ColorPicker,
  InputNumber,
  Row,
  Col,
  Select,
  Button,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';
import { FONT_WEIGHTS } from '@/utils/options';
import { BOX_SHADOW_OPTIONS } from '@/utils/helpers/getBoxShadow';

const { TextArea } = Input;

const AccordionSettings = ({ form }) => {
  // Color values using the new pattern
  const panelBackground = getFormColorValue(
    form,
    ['accordion', 'panelStyle', 'background'],
    '#ffffffe5'
  );
  const panelBorderColor = getFormColorValue(
    form,
    ['accordion', 'panelStyle', 'borderColor'],
    '#e5e7eb'
  );
  const labelActiveColor = getFormColorValue(
    form,
    ['accordion', 'labelStyle', 'activeColor'],
    '#ef4444'
  );
  const labelInactiveColor = getFormColorValue(
    form,
    ['accordion', 'labelStyle', 'inactiveColor'],
    '#023168'
  );
  const contentColor = getFormColorValue(
    form,
    ['accordion', 'contentStyle', 'color'],
    '#324a6d'
  );
  const expandActiveColor = getFormColorValue(
    form,
    ['accordion', 'expandIcon', 'activeColor'],
    '#ef4444'
  );
  const expandInactiveColor = getFormColorValue(
    form,
    ['accordion', 'expandIcon', 'inactiveColor'],
    '#2563eb'
  );

  return (
    <div className="space-y-5">
      {/* Layout Settings */}
      <Card
        title="Layout & Structure"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['accordion', 'layout']}
              label="Layout"
              tooltip="Choose between one or two column layout"
            >
              <Select
                options={[
                  { value: 'one-column', label: 'Single Column' },
                  { value: 'two-columns', label: 'Two Columns' },
                ]}
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Panel Styling */}
      <Card
        title="Panel Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'background']}
              label="Panel Background"
              tooltip="Accordion panel background color"
            >
              <ColorPicker
                format="hex"
                value={panelBackground}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'panelStyle', 'background'],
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
              label="Border Color"
              tooltip="Panel border color"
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
              label="Border Radius"
              tooltip="Panel corner rounding"
            >
              <InputNumber
                min={0}
                max={24}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="12"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['accordion', 'panelStyle', 'boxShadow']}
              label="Box Shadow"
              tooltip="Panel shadow effect"
            >
              <Select
                options={BOX_SHADOW_OPTIONS}
                placeholder="Select shadow"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Label Styling */}
      <Card
        title="Label Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['accordion', 'labelStyle', 'activeColor']}
              label="Active Color"
              tooltip="Color when accordion is open"
            >
              <ColorPicker
                format="hex"
                value={labelActiveColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'labelStyle', 'activeColor'],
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
              name={['accordion', 'labelStyle', 'inactiveColor']}
              label="Inactive Color"
              tooltip="Color when accordion is closed"
            >
              <ColorPicker
                format="hex"
                value={labelInactiveColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'labelStyle', 'inactiveColor'],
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
              name={['accordion', 'labelStyle', 'fontSize']}
              label="Font Size"
              tooltip="Label font size"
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
              name={['accordion', 'labelStyle', 'fontWeight']}
              label="Font Weight"
              tooltip="Label font weight"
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
      </Card>

      {/* Content Styling */}
      <Card
        title="Content Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['accordion', 'contentStyle', 'color']}
              label="Text Color"
              tooltip="Content text color"
            >
              <ColorPicker
                format="hex"
                value={contentColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'contentStyle', 'color'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['accordion', 'contentStyle', 'fontSize']}
              label="Font Size"
              tooltip="Content font size"
            >
              <InputNumber
                min={10}
                max={20}
                step={1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="14"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['accordion', 'contentStyle', 'fontWeight']}
              label="Font Weight"
              tooltip="Content font weight"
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
      </Card>

      {/* Expand Icon */}
      <Card
        title="Expand Icon"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['accordion', 'expandIcon', 'activeColor']}
              label="Active Color"
              tooltip="Icon color when expanded"
            >
              <ColorPicker
                format="hex"
                value={expandActiveColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'expandIcon', 'activeColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name={['accordion', 'expandIcon', 'inactiveColor']}
              label="Inactive Color"
              tooltip="Icon color when collapsed"
            >
              <ColorPicker
                format="hex"
                value={expandInactiveColor}
                onChange={(color) =>
                  updateFormColorValue(
                    form,
                    ['accordion', 'expandIcon', 'inactiveColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* FAQ Content Management */}
      <Card
        title="FAQ Content"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <div className="space-y-6">
          <FAQListManagement
            form={form}
            listName={['accordion', 'leftAccordionData']}
            title="Left Column FAQs"
          />

          <FAQListManagement
            form={form}
            listName={['accordion', 'rightAccordionData']}
            title="Right Column FAQs"
          />
        </div>
      </Card>
    </div>
  );
};

// Reusable FAQ List Management Component
const FAQListManagement = ({ form, listName, title }) => {
  return (
    <Form.List name={listName}>
      {(fields, { add, remove }) => (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium text-blue-900">{title}</h4>
            <Button
              type="dashed"
              icon={<PlusOutlined />}
              onClick={() =>
                add({ key: `faq-${Date.now()}`, label: '', children: '' })
              }
              size="large"
            >
              Add FAQ
            </Button>
          </div>

          {fields.map((field, index) => (
            <Card key={field.key} size="small" className="mb-4 border-gray-200">
              <div className="flex justify-between items-start mb-3">
                <span className="font-medium text-gray-700">
                  FAQ {index + 1}
                </span>
                <Button
                  danger
                  type="text"
                  icon={<DeleteOutlined />}
                  onClick={() => remove(field.name)}
                  size="small"
                />
              </div>

              <Row gutter={16}>
                <Col span={24}>
                  <Form.Item
                    {...field}
                    name={[field.name, 'label']}
                    label="Question"
                    className="mb-3"
                  >
                    <Input
                      placeholder="Enter question..."
                      size="large"
                      className="rounded-lg"
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    {...field}
                    name={[field.name, 'children']}
                    label="Answer"
                    className="mb-0"
                  >
                    <TextArea
                      placeholder="Enter answer..."
                      rows={3}
                      size="large"
                      className="rounded-lg"
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Card>
          ))}
        </div>
      )}
    </Form.List>
  );
};

export default AccordionSettings;
