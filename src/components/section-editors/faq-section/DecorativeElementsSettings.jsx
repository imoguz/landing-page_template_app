'use client';

import { Card, Form, Switch, ColorPicker, Row, Col } from 'antd';
import { getFormColorValue, updateFormColorValue } from '@/utils/helpers';

const DecorativeElementsSettings = ({ form }) => {
  const topCircleColor = getFormColorValue(
    form,
    ['decorativeElements', 'topCircleColor'],
    '#bfdbfe'
  );
  const bottomCircleColor = getFormColorValue(
    form,
    ['decorativeElements', 'bottomCircleColor'],
    '#c7d2fe'
  );

  return (
    <Card
      title="Decorative Elements"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name={['decorativeElements', 'showTopCircle']}
            label="Show Top Circle"
            valuePropName="checked"
            tooltip="Toggle top decorative circle"
            className="mb-4"
          >
            <Switch size="default" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name={['decorativeElements', 'showBottomCircle']}
            label="Show Bottom Circle"
            valuePropName="checked"
            tooltip="Toggle bottom decorative circle"
            className="mb-4"
          >
            <Switch size="default" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name={['decorativeElements', 'topCircleColor']}
            label="Top Circle Color"
            tooltip="Color for top decorative circle"
          >
            <ColorPicker
              format="hex"
              value={topCircleColor}
              onChange={(color) =>
                updateFormColorValue(
                  form,
                  ['decorativeElements', 'topCircleColor'],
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
            name={['decorativeElements', 'bottomCircleColor']}
            label="Bottom Circle Color"
            tooltip="Color for bottom decorative circle"
          >
            <ColorPicker
              format="hex"
              value={bottomCircleColor}
              onChange={(color) =>
                updateFormColorValue(
                  form,
                  ['decorativeElements', 'bottomCircleColor'],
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
  );
};

export default DecorativeElementsSettings;
