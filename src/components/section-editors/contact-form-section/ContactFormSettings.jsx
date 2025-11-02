'use client';

import {
  Card,
  Form,
  Input,
  Switch,
  ColorPicker,
  Row,
  Col,
  Button,
  Divider,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import ImageUpload from '@/components/common/ImageUpload';
import { normalizeColor } from '@/utils/helpers';

const { TextArea } = Input;

const ContactFormSettings = ({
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

  // Color values
  const formTitleBg = getColorValue(['form', 'titleBackground'], '#ef7b3f');
  const formTitleGradient = getColorValue(
    ['form', 'titleGradientTo'],
    '#ff9b66'
  );
  const formBg = getColorValue(['form', 'formBackground'], '#0b629e');
  const formGradient = getColorValue(['form', 'formGradientTo'], '#094a7a');
  const submitBtnBg = getColorValue(
    ['form', 'submitButton', 'backgroundColor'],
    '#ef7b3f'
  );
  const submitBtnGradient = getColorValue(
    ['form', 'submitButton', 'gradientTo'],
    '#ff9b66'
  );
  const submitBtnText = getColorValue(
    ['form', 'submitButton', 'textColor'],
    '#ffffff'
  );

  return (
    <div className="space-y-6">
      {/* Layout Settings */}
      <Card
        title="Layout Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['layout', 'showInfoSection']}
              label="Show Info Section"
              valuePropName="checked"
              tooltip="Display the information cards section"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['layout', 'showImages']}
              label="Show Images"
              valuePropName="checked"
              tooltip="Display left side images"
            >
              <Switch />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name={['layout', 'showButtons']}
              label="Show Action Buttons"
              valuePropName="checked"
              tooltip="Display quote and call buttons"
            >
              <Switch />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Content Settings */}
      <Card
        title="Content Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['content', 'whyChooseTitle']}
          label="Why Choose Us Title"
          tooltip="Title for the information section"
        >
          <Input placeholder="Why Choose Us?" size="large" />
        </Form.Item>

        <Form.Item
          name={['content', 'whyChooseDescription']}
          label="Why Choose Us Description"
          tooltip="Description text for the information section"
        >
          <TextArea
            rows={4}
            placeholder="Describe why customers should choose your services..."
            size="large"
          />
        </Form.Item>

        <Form.Item
          name={['content', 'footerText']}
          label="Form Footer Text"
          tooltip="Text displayed below the submit button"
        >
          <Input placeholder="Contact confirmation message" size="large" />
        </Form.Item>
      </Card>

      {/* Images Settings */}
      <Card
        title="Images Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Left Image 1"
              tooltip="First image displayed on the left side"
            >
              <ImageUpload
                value={form.getFieldValue(['images', 'leftImage1'])}
                onChange={(imageState) =>
                  onImageChange('leftImage1', imageState)
                }
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Left Image 2"
              tooltip="Second image displayed on the left side"
            >
              <ImageUpload
                value={form.getFieldValue(['images', 'leftImage2'])}
                onChange={(imageState) =>
                  onImageChange('leftImage2', imageState)
                }
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Form Styling */}
      <Card
        title="Form Styling"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['form', 'title']}
              label="Form Title"
              tooltip="Title displayed in form header"
            >
              <Input placeholder="REQUEST A FREE QUOTE" size="large" />
            </Form.Item>
          </Col>
        </Row>

        <Divider orientation="left">Form Header Colors</Divider>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['form', 'titleBackground']}
              label="Header Start Color"
              tooltip="Form header gradient start color"
            >
              <ColorPicker
                format="hex"
                value={formTitleBg}
                onChange={(color) =>
                  updateFormValue(
                    ['form', 'titleBackground'],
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
            <Form.Item
              name={['form', 'titleGradientTo']}
              label="Header End Color"
              tooltip="Form header gradient end color"
            >
              <ColorPicker
                format="hex"
                value={formTitleGradient}
                onChange={(color) =>
                  updateFormValue(
                    ['form', 'titleGradientTo'],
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
        </Row>

        <Divider orientation="left">Form Background Colors</Divider>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['form', 'formBackground']}
              label="Form Start Color"
              tooltip="Form background gradient start color"
            >
              <ColorPicker
                format="hex"
                value={formBg}
                onChange={(color) =>
                  updateFormValue(
                    ['form', 'formBackground'],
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
            <Form.Item
              name={['form', 'formGradientTo']}
              label="Form End Color"
              tooltip="Form background gradient end color"
            >
              <ColorPicker
                format="hex"
                value={formGradient}
                onChange={(color) =>
                  updateFormValue(
                    ['form', 'formGradientTo'],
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
        </Row>

        <Divider orientation="left">Submit Button</Divider>
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['form', 'submitButton', 'text']}
              label="Button Text"
              tooltip="Submit button text"
            >
              <Input placeholder="SUBMIT" size="large" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={['form', 'submitButton', 'backgroundColor']}
              label="Button Start Color"
              tooltip="Submit button gradient start color"
            >
              <ColorPicker
                format="hex"
                value={submitBtnBg}
                onChange={(color) =>
                  updateFormValue(
                    ['form', 'submitButton', 'backgroundColor'],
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
              name={['form', 'submitButton', 'gradientTo']}
              label="Button End Color"
              tooltip="Submit button gradient end color"
            >
              <ColorPicker
                format="hex"
                value={submitBtnGradient}
                onChange={(color) =>
                  updateFormValue(
                    ['form', 'submitButton', 'gradientTo'],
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
              name={['form', 'submitButton', 'textColor']}
              label="Button Text Color"
              tooltip="Submit button text color"
            >
              <ColorPicker
                format="hex"
                value={submitBtnText}
                onChange={(color) =>
                  updateFormValue(
                    ['form', 'submitButton', 'textColor'],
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
        </Row>

        <Divider orientation="left">Form Configuration</Divider>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['form', 'webhookUrl']}
              label="Webhook URL"
              tooltip="URL to send form data"
            >
              <Input placeholder="https://hook.us1.make.com/..." size="large" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name={['form', 'thankYouUrl']}
              label="Thank You URL"
              tooltip="URL to redirect after form submission"
            >
              <Input placeholder="https://thank-you" size="large" />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Services & Products */}
      <Card
        title="Services & Products"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.List name={['form', 'services']}>
          {(fields, { add, remove }) => (
            <>
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium">Services</span>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  icon={<PlusOutlined />}
                >
                  Add Service
                </Button>
              </div>
              {fields.map((field, index) => (
                <Form.Item key={field.key} className="mb-2">
                  <div className="flex gap-2">
                    <Form.Item {...field} noStyle>
                      <Input
                        placeholder="Service name"
                        style={{ width: '90%' }}
                      />
                    </Form.Item>
                    <Button
                      danger
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => remove(field.name)}
                    />
                  </div>
                </Form.Item>
              ))}
            </>
          )}
        </Form.List>

        <Form.List name={['form', 'products']}>
          {(fields, { add, remove }) => (
            <>
              <div className="flex justify-between items-center mb-4 mt-4">
                <span className="font-medium">Products</span>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  icon={<PlusOutlined />}
                >
                  Add Product
                </Button>
              </div>
              {fields.map((field, index) => (
                <Form.Item key={field.key} className="mb-2">
                  <div className="flex gap-2">
                    <Form.Item {...field} noStyle>
                      <Input
                        placeholder="Product name"
                        style={{ width: '90%' }}
                      />
                    </Form.Item>
                    <Button
                      danger
                      type="text"
                      icon={<DeleteOutlined />}
                      onClick={() => remove(field.name)}
                    />
                  </div>
                </Form.Item>
              ))}
            </>
          )}
        </Form.List>
      </Card>

      {/* Action Buttons */}
      <Card
        title="Action Buttons"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['buttons', 'quoteButton', 'show']}
              label="Show Quote Button"
              valuePropName="checked"
              tooltip="Display the quote button"
            >
              <Switch />
            </Form.Item>

            <Form.Item
              name={['buttons', 'quoteButton', 'text']}
              label="Quote Button Text"
            >
              <Input placeholder="Get a Free Quote" size="large" />
            </Form.Item>

            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name={['buttons', 'quoteButton', 'backgroundColor']}
                  label="Start Color"
                >
                  <ColorPicker
                    format="hex"
                    onChange={(color) =>
                      updateFormValue(
                        ['buttons', 'quoteButton', 'backgroundColor'],
                        color.toHexString()
                      )
                    }
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name={['buttons', 'quoteButton', 'gradientTo']}
                  label="End Color"
                >
                  <ColorPicker
                    format="hex"
                    onChange={(color) =>
                      updateFormValue(
                        ['buttons', 'quoteButton', 'gradientTo'],
                        color.toHexString()
                      )
                    }
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name={['buttons', 'quoteButton', 'textColor']}
                  label="Text Color"
                >
                  <ColorPicker
                    format="hex"
                    onChange={(color) =>
                      updateFormValue(
                        ['buttons', 'quoteButton', 'textColor'],
                        color.toHexString()
                      )
                    }
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>

          <Col span={12}>
            <Form.Item
              name={['buttons', 'callButton', 'show']}
              label="Show Call Button"
              valuePropName="checked"
              tooltip="Display the call button"
            >
              <Switch />
            </Form.Item>

            <Form.Item
              name={['buttons', 'callButton', 'text']}
              label="Call Button Text"
            >
              <Input placeholder="Call Us Now" size="large" />
            </Form.Item>

            <Form.Item
              name={['buttons', 'callButton', 'phoneNumber']}
              label="Phone Number"
            >
              <Input placeholder="+16788456864" size="large" />
            </Form.Item>

            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name={['buttons', 'callButton', 'backgroundColor']}
                  label="Start Color"
                >
                  <ColorPicker
                    format="hex"
                    onChange={(color) =>
                      updateFormValue(
                        ['buttons', 'callButton', 'backgroundColor'],
                        color.toHexString()
                      )
                    }
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name={['buttons', 'callButton', 'gradientTo']}
                  label="End Color"
                >
                  <ColorPicker
                    format="hex"
                    onChange={(color) =>
                      updateFormValue(
                        ['buttons', 'callButton', 'gradientTo'],
                        color.toHexString()
                      )
                    }
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name={['buttons', 'callButton', 'textColor']}
                  label="Text Color"
                >
                  <ColorPicker
                    format="hex"
                    onChange={(color) =>
                      updateFormValue(
                        ['buttons', 'callButton', 'textColor'],
                        color.toHexString()
                      )
                    }
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ContactFormSettings;
