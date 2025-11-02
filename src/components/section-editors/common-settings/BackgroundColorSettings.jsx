'use client';

import { Form, Row, Col, Radio, ColorPicker, Select } from 'antd';
import { GRADIENT_DIRECTIONS } from '@/utils/options';
import { normalizeColor } from '@/utils/helpers';

const BackgroundColorSettings = ({
  form,
  basePath = [],
  defaultType = 'solid',
  defaultColor = '#ffffff',
  defaultGradientTo = '#ffffff',
  colorLabel = 'Background Color',
  startColorLabel = 'Gradient Start Color',
  endColorLabel = 'Gradient End Color',
}) => {
  const typePath = [...basePath, 'backgroundType'];
  const colorPath = [...basePath, 'backgroundColor'];
  const gradientToPath = [...basePath, 'backgroundGradientTo'];
  const directionPath = [...basePath, 'gradientDirection'];

  const backgroundType = Form.useWatch(typePath, form) || defaultType;

  const colorValue =
    form.getFieldValue(colorPath) || normalizeColor(defaultColor);
  const gradientToValue =
    form.getFieldValue(gradientToPath) || normalizeColor(defaultGradientTo);

  const handleColorChange = (path, color) => {
    form.setFieldValue(path, color.toHexString());
  };

  return (
    <>
      {/* Background Type Selector */}
      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            name={typePath}
            label="Background Type"
            tooltip="Choose between solid color or gradient background"
          >
            <Radio.Group>
              <Radio value="solid">Solid Color</Radio>
              <Radio value="gradient">Gradient</Radio>
            </Radio.Group>
          </Form.Item>
        </Col>
      </Row>

      {/* Conditional Rendering */}
      {backgroundType === 'solid' ? (
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={colorPath}
              label={colorLabel}
              tooltip="Section background color"
            >
              <ColorPicker
                format="hex"
                value={colorValue}
                onChange={(color) => handleColorChange(colorPath, color)}
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>
        </Row>
      ) : (
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={colorPath}
              label={startColorLabel}
              tooltip="Gradient start color"
            >
              <ColorPicker
                format="hex"
                value={colorValue}
                onChange={(color) => handleColorChange(colorPath, color)}
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={gradientToPath}
              label={endColorLabel}
              tooltip="Gradient end color"
            >
              <ColorPicker
                format="hex"
                value={gradientToValue}
                onChange={(color) => handleColorChange(gradientToPath, color)}
                size="large"
                showText={(color) => (
                  <span>Hex Code: {color.toHexString()}</span>
                )}
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={directionPath}
              label="Gradient Direction"
              tooltip="Direction of the gradient"
            >
              <Select
                options={GRADIENT_DIRECTIONS}
                placeholder="Select gradient direction"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      )}
    </>
  );
};

export default BackgroundColorSettings;
