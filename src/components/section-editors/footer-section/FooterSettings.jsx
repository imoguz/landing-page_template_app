'use client';

import {
  Form,
  Card,
  Input,
  Switch,
  ColorPicker,
  InputNumber,
  Row,
  Col,
  Button,
  List,
} from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { normalizeColor } from '@/utils/helpers';

const { TextArea } = Input;

const FooterSettings = ({
  form,
  logoImageState,
  onLogoImageChange,
  onLogoImageRemove,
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

  // Color values
  const linkColor = getColorValue(['styling', 'linkColor'], '#F5F5F5');
  const linkHoverColor = getColorValue(
    ['styling', 'linkHoverColor'],
    '#ffa500'
  );
  const accentColor = getColorValue(['styling', 'accentColor'], '#ffa500');
  const ctaGradientFrom = getColorValue(
    ['styling', 'ctaGradientFrom'],
    '#ffd532'
  );
  const ctaGradientTo = getColorValue(['styling', 'ctaGradientTo'], '#ffdd54');
  const ctaTextColor = getColorValue(['styling', 'ctaTextColor'], '#001c8f');
  const workingHoursBackground = getColorValue(
    ['styling', 'workingHoursBackground'],
    'rgba(255, 255, 255, 0.05)'
  );

  return (
    <div className="space-y-6">
      {/* Logo & Company Info */}
      <Card
        title="Logo & Company Information"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Logo" tooltip="Upload your company logo">
              <ImageUpload
                value={logoImageState?.url}
                onChange={onLogoImageChange}
                onRemove={onLogoImageRemove}
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={['logo', 'width']}
              label="Logo Width"
              tooltip="Logo display width in pixels"
            >
              <InputNumber
                min={50}
                max={500}
                style={{ width: '100%' }}
                size="large"
                addonAfter="px"
                placeholder="200"
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={['logo', 'height']}
              label="Logo Height"
              tooltip="Logo display height in pixels"
            >
              <InputNumber
                min={20}
                max={200}
                style={{ width: '100%' }}
                size="large"
                addonAfter="px"
                placeholder="50"
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="companyDescription"
          label="Company Description"
          tooltip="Brief description about your company"
        >
          <TextArea
            rows={3}
            placeholder="Enter company description..."
            size="large"
            className="rounded-lg"
          />
        </Form.Item>
      </Card>

      {/* Social Media */}
      <Card
        title="Social Media Links"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['socialMedia', 'showSocialMedia']}
          label="Show Social Media Links"
          valuePropName="checked"
          tooltip="Display social media icons in footer"
          className="mb-4"
        >
          <Switch />
        </Form.Item>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['socialMedia', 'facebookUrl']}
              label="Facebook URL"
              tooltip="Your Facebook page URL"
            >
              <Input
                placeholder="https://facebook.com/yourpage"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['socialMedia', 'instagramUrl']}
              label="Instagram URL"
              tooltip="Your Instagram profile URL"
            >
              <Input
                placeholder="https://instagram.com/yourprofile"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['socialMedia', 'youtubeUrl']}
              label="YouTube URL"
              tooltip="Your YouTube channel URL"
            >
              <Input
                placeholder="https://youtube.com/yourchannel"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Navigation Columns */}
      <Card
        title="Navigation Columns"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name="navigationColumns">
          {(fields, { add, remove }) => (
            <>
              {fields.map((field, index) => (
                <Card
                  key={field.key}
                  size="small"
                  title={`Column ${index + 1}`}
                  className="mb-4"
                  extra={
                    <Button
                      danger
                      size="small"
                      icon={<DeleteOutlined />}
                      onClick={() => remove(field.name)}
                    >
                      Remove
                    </Button>
                  }
                >
                  <Form.Item
                    {...field}
                    name={[field.name, 'title']}
                    label="Column Title"
                    fieldKey={[field.fieldKey, 'title']}
                  >
                    <Input placeholder="Enter column title" />
                  </Form.Item>

                  <Form.List name={[field.name, 'items']}>
                    {(itemFields, itemOperations) => (
                      <>
                        <div className="mb-2">
                          <strong>Menu Items:</strong>
                        </div>
                        {itemFields.map((itemField, itemIndex) => (
                          <Form.Item
                            {...itemField}
                            key={itemField.key}
                            label={`Item ${itemIndex + 1}`}
                            style={{ marginBottom: 8 }}
                          >
                            <Input
                              placeholder="Enter menu item text"
                              addonAfter={
                                <Button
                                  danger
                                  size="small"
                                  icon={<DeleteOutlined />}
                                  onClick={() =>
                                    itemOperations.remove(itemField.name)
                                  }
                                />
                              }
                            />
                          </Form.Item>
                        ))}
                        <Button
                          type="dashed"
                          onClick={() => itemOperations.add()}
                          icon={<PlusOutlined />}
                          className="w-full"
                        >
                          Add Menu Item
                        </Button>
                      </>
                    )}
                  </Form.List>
                </Card>
              ))}
              <Button
                type="dashed"
                onClick={() => add()}
                icon={<PlusOutlined />}
                className="w-full"
              >
                Add Navigation Column
              </Button>
            </>
          )}
        </Form.List>
      </Card>

      {/* Right Column Content */}
      <Card
        title="Right Column Content"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['rightColumn', 'headline']}
          label="Headline"
          tooltip="Right column headline text"
        >
          <Input
            placeholder="Enter headline"
            size="large"
            className="rounded-lg"
          />
        </Form.Item>

        <Form.Item
          name={['rightColumn', 'description']}
          label="Description"
          tooltip="Right column description text"
        >
          <TextArea
            rows={3}
            placeholder="Enter description..."
            size="large"
            className="rounded-lg"
          />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['rightColumn', 'showCta']}
              label="Show Call-to-Action Button"
              valuePropName="checked"
              tooltip="Display CTA button in right column"
              className="mb-0"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name={['rightColumn', 'showWorkingHours']}
              label="Show Working Hours"
              valuePropName="checked"
              tooltip="Display working hours section"
              className="mb-0"
            >
              <Switch />
            </Form.Item>
          </Col>
        </Row>

        {/* CTA Settings */}
        <Form.Item noStyle shouldUpdate>
          {() => {
            const showCta = form.getFieldValue(['rightColumn', 'showCta']);
            if (!showCta) return null;

            return (
              <div className="mt-4 p-4 border rounded-lg bg-gray-50">
                <h4 className="font-medium mb-4">CTA Button Settings</h4>
                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item
                      name={['rightColumn', 'ctaText']}
                      label="Button Text"
                    >
                      <Input placeholder="Get a Free Quote" />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name={['rightColumn', 'ctaLink']}
                      label="Button Link"
                    >
                      <Input placeholder="#contact" />
                    </Form.Item>
                  </Col>
                </Row>
              </div>
            );
          }}
        </Form.Item>

        {/* Working Hours */}
        <Form.Item noStyle shouldUpdate>
          {() => {
            const showWorkingHours = form.getFieldValue([
              'rightColumn',
              'showWorkingHours',
            ]);
            if (!showWorkingHours) return null;

            return (
              <div className="mt-4 p-4 border rounded-lg bg-gray-50">
                <h4 className="font-medium mb-4">Working Hours</h4>
                <Form.List name={['rightColumn', 'workingHours']}>
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map((field, index) => (
                        <Row key={field.key} gutter={16} className="mb-2">
                          <Col span={10}>
                            <Form.Item
                              {...field}
                              name={[field.name, 'day']}
                              label="Day"
                            >
                              <Input placeholder="e.g., Mon-Fri" />
                            </Form.Item>
                          </Col>
                          <Col span={10}>
                            <Form.Item
                              {...field}
                              name={[field.name, 'hours']}
                              label="Hours"
                            >
                              <Input placeholder="e.g., 9 am – 5 pm" />
                            </Form.Item>
                          </Col>
                          <Col span={4}>
                            <Button
                              danger
                              icon={<DeleteOutlined />}
                              onClick={() => remove(field.name)}
                              className="mt-6"
                            />
                          </Col>
                        </Row>
                      ))}
                      <Button
                        type="dashed"
                        onClick={() => add()}
                        icon={<PlusOutlined />}
                        className="w-full"
                      >
                        Add Working Hours
                      </Button>
                    </>
                  )}
                </Form.List>
              </div>
            );
          }}
        </Form.Item>
      </Card>

      {/* Footer Bottom Text */}
      <Card
        title="Footer Bottom Text"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name="footerBottomText"
          label="Bottom Text"
          tooltip="Text displayed at the very bottom of footer"
        >
          <Input
            placeholder="Enter footer bottom text"
            size="large"
            className="rounded-lg"
          />
        </Form.Item>
      </Card>

      {/* Styling */}
      <Card title="Styling" size="small" className="shadow-sm border-gray-200">
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['styling', 'linkColor']}
              label="Link Color"
              tooltip="Default color for footer links"
            >
              <ColorPicker
                format="hex"
                value={linkColor}
                onChange={(color) =>
                  updateFormValue(['styling', 'linkColor'], color.toHexString())
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['styling', 'linkHoverColor']}
              label="Link Hover Color"
              tooltip="Color when hovering over links"
            >
              <ColorPicker
                format="hex"
                value={linkHoverColor}
                onChange={(color) =>
                  updateFormValue(
                    ['styling', 'linkHoverColor'],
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
              name={['styling', 'accentColor']}
              label="Accent Color"
              tooltip="Color for icons and highlights"
            >
              <ColorPicker
                format="hex"
                value={accentColor}
                onChange={(color) =>
                  updateFormValue(
                    ['styling', 'accentColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['styling', 'ctaGradientFrom']}
              label="CTA Gradient Start"
              tooltip="CTA button gradient start color"
            >
              <ColorPicker
                format="hex"
                value={ctaGradientFrom}
                onChange={(color) =>
                  updateFormValue(
                    ['styling', 'ctaGradientFrom'],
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
              name={['styling', 'ctaGradientTo']}
              label="CTA Gradient End"
              tooltip="CTA button gradient end color"
            >
              <ColorPicker
                format="hex"
                value={ctaGradientTo}
                onChange={(color) =>
                  updateFormValue(
                    ['styling', 'ctaGradientTo'],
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
              name={['styling', 'ctaTextColor']}
              label="CTA Text Color"
              tooltip="CTA button text color"
            >
              <ColorPicker
                format="hex"
                value={ctaTextColor}
                onChange={(color) =>
                  updateFormValue(
                    ['styling', 'ctaTextColor'],
                    color.toHexString()
                  )
                }
                size="large"
                showText={(color) => <span>Hex: {color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['styling', 'workingHoursBackground']}
              label="Working Hours Background"
              tooltip="Background color for working hours section"
            >
              <ColorPicker
                format="hex"
                value={workingHoursBackground}
                onChange={(color) =>
                  updateFormValue(
                    ['styling', 'workingHoursBackground'],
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
    </div>
  );
};

export default FooterSettings;
