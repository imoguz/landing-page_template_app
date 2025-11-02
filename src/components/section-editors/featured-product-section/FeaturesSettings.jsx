// FeaturesSettings.jsx
'use client';

import { Form, Button, Card, Input, Row, Col } from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';

const { TextArea } = Input;

const FeaturesSettings = ({ form }) => {
  return (
    <Card
      title="Features List"
      size="small"
      className="shadow-sm border-gray-200"
    >
      <Form.List name="features">
        {(fields, { add, remove, move }) => (
          <div className="space-y-4">
            {fields.map((field, index) => (
              <FeatureItem
                key={field.key}
                field={field}
                index={index}
                form={form}
                onMove={move}
                onRemove={remove}
                totalFields={fields.length}
              />
            ))}

            <AddFeatureButton onAdd={add} />
          </div>
        )}
      </Form.List>
    </Card>
  );
};

const FeatureItem = ({ field, index, form, onMove, onRemove, totalFields }) => {
  return (
    <Card
      size="small"
      title={`Feature ${index + 1}`}
      className="relative group hover:border-gray-300 transition-colors"
      extra={
        <FeatureActions
          index={index}
          totalFields={totalFields}
          onMove={onMove}
          onRemove={() => onRemove(field.name)}
        />
      }
    >
      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            name={[field.name, 'title']}
            label="Feature Title"
            tooltip="Short title for the feature"
            className="mb-3"
          >
            <Input
              placeholder="Small Class Sizes"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>

        <Col span={24}>
          <Form.Item
            name={[field.name, 'desc']}
            label="Feature Description"
            tooltip="Detailed description of the feature"
            className="mb-0"
          >
            <TextArea
              rows={2}
              placeholder="Personalized attention with class sizes under 15 students"
              size="large"
              className="rounded-lg"
            />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

const FeatureActions = ({ index, totalFields, onMove, onRemove }) => (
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

const AddFeatureButton = ({ onAdd }) => (
  <Button
    type="dashed"
    className="w-full h-12 border-2 border-dashed border-gray-300 hover:border-gray-400"
    onClick={() =>
      onAdd({
        id: `feature-${Date.now()}`,
        title: 'New Feature',
        desc: 'Feature description',
      })
    }
  >
    <div className="flex items-center justify-center space-x-2">
      <PlusOutlined className="text-gray-500" />
      <span className="text-gray-500">Add New Feature</span>
    </div>
  </Button>
);

export default FeaturesSettings;
