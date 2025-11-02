'use client';

import { Form, Input, Switch, ColorPicker, Card, Row, Col } from 'antd';
import { normalizeColor } from '@/utils/helpers';

const ButtonSettings = ({ form }) => {
  const getColorValue = (path, defaultValue = '#000000') => {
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

      if (paths.length === 3) {
        const parentValue = form.getFieldValue(paths[0]) || {};
        const childValue = parentValue[paths[1]] || {};

        form.setFieldsValue({
          [paths[0]]: {
            ...parentValue,
            [paths[1]]: {
              ...childValue,
              [paths[2]]: value,
            },
          },
        });
      }
    } catch (error) {
      console.warn('Form update error:', error);
    }
  };

  const quoteBgColor = getColorValue(
    ['buttons', 'quoteButton', 'backgroundColor'],
    '#003262'
  );
  const quoteGradientColor = getColorValue(
    ['buttons', 'quoteButton', 'gradientTo'],
    '#004898'
  );
  const quoteTextColor = getColorValue(
    ['buttons', 'quoteButton', 'textColor'],
    '#ffffff'
  );

  const phoneBgColor = getColorValue(
    ['buttons', 'phoneButton', 'backgroundColor'],
    '#00a321'
  );
  const phoneGradientColor = getColorValue(
    ['buttons', 'phoneButton', 'gradientTo'],
    '#00c853'
  );
  const phoneTextColor = getColorValue(
    ['buttons', 'phoneButton', 'textColor'],
    '#ffffff'
  );

  return (
    <div className="space-y-6">
      {/* Quote Button Settings */}
      <Card
        title="Quote Button"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['buttons', 'quoteButton', 'text']}
              label="Button Text"
              tooltip="Text for the quote button"
            >
              <Input
                placeholder="Get a Free Quote"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              name={['buttons', 'quoteButton', 'showIcon']}
              label="Show Icon"
              valuePropName="checked"
              tooltip="Show arrow icon in button"
            >
              <Switch size="default" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['buttons', 'quoteButton', 'backgroundColor']}
              label="Background Color"
              tooltip="Button gradient start color"
            >
              <ColorPicker
                format="hex"
                value={quoteBgColor}
                onChange={(color) =>
                  updateFormValue(
                    ['buttons', 'quoteButton', 'backgroundColor'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['buttons', 'quoteButton', 'gradientTo']}
              label="Gradient To"
              tooltip="Button gradient end color"
            >
              <ColorPicker
                format="hex"
                value={quoteGradientColor}
                onChange={(color) =>
                  updateFormValue(
                    ['buttons', 'quoteButton', 'gradientTo'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['buttons', 'quoteButton', 'textColor']}
              label="Text Color"
              tooltip="Button text color"
            >
              <ColorPicker
                format="hex"
                value={quoteTextColor}
                onChange={(color) =>
                  updateFormValue(
                    ['buttons', 'quoteButton', 'textColor'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Phone Button Settings */}
      <Card
        title="Phone Button"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['buttons', 'phoneButton', 'text']}
              label="Button Text"
              tooltip="Text for the phone button"
            >
              <Input
                placeholder="(678) 845-6864"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['buttons', 'phoneButton', 'phoneNumber']}
              label="Phone Number"
              tooltip="Actual phone number for calling"
            >
              <Input
                placeholder="+16788456864"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={4}>
            <Form.Item
              name={['buttons', 'phoneButton', 'showIcon']}
              label="Show Icon"
              valuePropName="checked"
              tooltip="Show phone icon in button"
            >
              <Switch size="default" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['buttons', 'phoneButton', 'backgroundColor']}
              label="Background Color"
              tooltip="Button gradient start color"
            >
              <ColorPicker
                format="hex"
                value={phoneBgColor}
                onChange={(color) =>
                  updateFormValue(
                    ['buttons', 'phoneButton', 'backgroundColor'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['buttons', 'phoneButton', 'gradientTo']}
              label="Gradient To"
              tooltip="Button gradient end color"
            >
              <ColorPicker
                format="hex"
                value={phoneGradientColor}
                onChange={(color) =>
                  updateFormValue(
                    ['buttons', 'phoneButton', 'gradientTo'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['buttons', 'phoneButton', 'textColor']}
              label="Text Color"
              tooltip="Button text color"
            >
              <ColorPicker
                format="hex"
                value={phoneTextColor}
                onChange={(color) =>
                  updateFormValue(
                    ['buttons', 'phoneButton', 'textColor'],
                    color.toHexString()
                  )
                }
                showText={(color) => <span>{color.toHexString()}</span>}
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default ButtonSettings;
