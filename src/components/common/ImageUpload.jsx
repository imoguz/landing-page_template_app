'use client';
import React, { useState, useEffect } from 'react';
import { Upload } from 'antd';
import { getImageUrl } from '@/utils/helpers';
import { IMAGE_STATUS, createImageState } from '@/utils/constants';

export default function ImageUpload({ value, onChange, maxCount = 1 }) {
  const [imageState, setImageState] = useState(createImageState());

  // ✅ DÜZELTİLDİ: value artık sadece URL string
  useEffect(() => {
    if (value) {
      // value direkt URL string
      setImageState(createImageState(getImageUrl(value), IMAGE_STATUS.IDLE));
    } else {
      setImageState(createImageState());
    }
  }, [value]);

  const handleChange = ({ fileList: newFileList }) => {
    const firstFile = newFileList[0];
    console.log('ImageUpload handleChange:', newFileList);
    if (firstFile?.originFileObj) {
      // Yeni dosya yüklendi
      const status = imageState.url ? IMAGE_STATUS.UPDATE : IMAGE_STATUS.CREATE;
      const newState = createImageState(
        URL.createObjectURL(firstFile.originFileObj),
        status,
        firstFile.originFileObj
      );

      setImageState(newState);
      onChange?.(newState);
    } else if (newFileList.length === 0) {
      // Resim silindi
      const newState = createImageState(null, IMAGE_STATUS.REMOVE);
      setImageState(newState);
      onChange?.(newState);
    }
  };

  const handleRemove = () => {
    if (imageState.url) {
      const newState = createImageState(null, IMAGE_STATUS.REMOVE);
      setImageState(newState);
      onChange?.(newState);
    }
    return true;
  };

  const fileList = imageState.url
    ? [
        {
          uid: '-1',
          name: 'image',
          status: 'done',
          url: imageState.url,
        },
      ]
    : [];

  return (
    <Upload
      listType="picture-card"
      fileList={fileList}
      onChange={handleChange}
      onRemove={handleRemove}
      beforeUpload={() => false}
      maxCount={maxCount}
      accept="image/*"
    >
      {fileList.length < maxCount && '+ Upload'}
    </Upload>
  );
}
