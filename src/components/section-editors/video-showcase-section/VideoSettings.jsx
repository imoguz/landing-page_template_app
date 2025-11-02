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
  Switch,
} from 'antd';
import { normalizeColor } from '@/utils/helpers';
import { ANIMATION_OPTIONS, SHADOW_OPTIONS } from '@/utils/options';
import ImageUpload from '@/components/common/ImageUpload';

const { TextArea } = Input;

const VideoSettings = ({
  form,
  thumbnailImageState,
  onThumbnailImageChange,
  onThumbnailImageRemove,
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
  const playButtonBgColor = getColorValue(
    ['video', 'playButton', 'backgroundColor'],
    '#ffffff'
  );
  const playButtonIconColor = getColorValue(
    ['video', 'playButton', 'iconColor'],
    '#f07b3f'
  );
  const overlayColor = getColorValue(
    ['video', 'overlay', 'backgroundColor'],
    '#000000'
  );

  return (
    <div className="space-y-5">
      {/* Video URL */}
      <Card
        title="Video Configuration"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          name={['video', 'youtubeUrl']}
          label="YouTube Embed URL"
          tooltip="Paste the YouTube embed URL (e.g., https://www.youtube.com/embed/VIDEO_ID)"
          rules={[
            {
              required: true,
              message: 'Please enter a valid YouTube embed URL',
            },
          ]}
        >
          <Input
            placeholder="https://www.youtube.com/embed/XLkcQT-1neo"
            size="large"
            className="rounded-lg"
          />
        </Form.Item>
      </Card>

      {/* Thumbnail Image */}
      <Card
        title="Thumbnail Image"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Form.Item
          label="Video Thumbnail"
          tooltip="Thumbnail image that will be displayed before playing the video"
        >
          <ImageUpload
            value={thumbnailImageState?.url}
            onChange={onThumbnailImageChange}
            onRemove={onThumbnailImageRemove}
            aspectRatio={16 / 9}
          />
        </Form.Item>
      </Card>

      {/* Play Button Settings */}
      <Card
        title="Play Button"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item
              name={['video', 'playButton', 'size']}
              label="Button Size"
              tooltip="Play button size in pixels"
            >
              <InputNumber
                min={40}
                max={120}
                step={4}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="80"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['video', 'playButton', 'opacity']}
              label="Button Opacity"
              tooltip="Play button background opacity (0-1)"
            >
              <InputNumber
                min={0.1}
                max={1}
                step={0.1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                placeholder="0.9"
              />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item
              name={['video', 'playButton', 'hoverScale']}
              label="Hover Scale"
              tooltip="Scale effect on hover (1 = no scale)"
            >
              <InputNumber
                min={1}
                max={1.5}
                step={0.1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                placeholder="1.1"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={['video', 'playButton', 'backgroundColor']}
              label="Button Background Color"
              tooltip="Play button background color"
            >
              <ColorPicker
                format="hex"
                value={playButtonBgColor}
                onChange={(color) =>
                  updateFormValue(
                    ['video', 'playButton', 'backgroundColor'],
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

          <Col span={12}>
            <Form.Item
              name={['video', 'playButton', 'iconColor']}
              label="Button Icon Color"
              tooltip="Play icon color"
            >
              <ColorPicker
                format="hex"
                value={playButtonIconColor}
                onChange={(color) =>
                  updateFormValue(
                    ['video', 'playButton', 'iconColor'],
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
      </Card>

      {/* Overlay Settings */}
      <Card
        title="Overlay Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['video', 'overlay', 'opacity']}
              label="Overlay Opacity"
              tooltip="Thumbnail overlay opacity (0-1)"
            >
              <InputNumber
                min={0}
                max={1}
                step={0.1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                placeholder="0.3"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['video', 'overlay', 'hoverOpacity']}
              label="Hover Opacity"
              tooltip="Overlay opacity on hover (0-1)"
            >
              <InputNumber
                min={0}
                max={1}
                step={0.1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                placeholder="0.4"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name={['video', 'overlay', 'backgroundColor']}
              label="Overlay Color"
              tooltip="Thumbnail overlay background color"
            >
              <ColorPicker
                format="hex"
                value={overlayColor}
                onChange={(color) =>
                  updateFormValue(
                    ['video', 'overlay', 'backgroundColor'],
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
      </Card>

      {/* Container Settings */}
      <Card
        title="Container Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['video', 'container', 'maxWidth']}
              label="Max Width"
              tooltip="Maximum width of video container"
            >
              <InputNumber
                min={400}
                max={2000}
                step={50}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="1290"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['video', 'container', 'borderRadius']}
              label="Border Radius"
              tooltip="Container corner rounding"
            >
              <InputNumber
                min={0}
                max={32}
                step={2}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="px"
                placeholder="16"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['video', 'container', 'shadow']}
              label="Box Shadow"
              tooltip="Container shadow style"
            >
              <Select
                options={SHADOW_OPTIONS}
                placeholder="Select shadow style"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>

      {/* Animation Settings */}
      <Card
        title="Animation Settings"
        size="small"
        className="shadow-sm border-gray-200"
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name={['video', 'animation', 'type']}
              label="Animation Type"
              tooltip="Video container entrance animation"
            >
              <Select
                options={ANIMATION_OPTIONS}
                placeholder="Select animation"
                size="large"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['video', 'animation', 'duration']}
              label="Animation Duration"
              tooltip="Animation duration in seconds"
            >
              <InputNumber
                min={0.1}
                max={3}
                step={0.1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="s"
                placeholder="0.6"
              />
            </Form.Item>
          </Col>

          <Col span={8}>
            <Form.Item
              name={['video', 'animation', 'delay']}
              label="Animation Delay"
              tooltip="Animation delay in seconds"
            >
              <InputNumber
                min={0}
                max={2}
                step={0.1}
                style={{ width: '100%' }}
                size="large"
                className="rounded-lg"
                addonAfter="s"
                placeholder="0.2"
              />
            </Form.Item>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default VideoSettings;
