'use client';

import { getImageUrl } from '@/utils/helpers';
import { Image } from 'antd';

export default function AppImage({
  src,
  alt = '',
  width,
  height,
  className = '',
  preview = false,
  fallback = '/images/no-image.png',
  ...rest
}) {
  const safeSrc = getImageUrl(src);

  return (
    <Image
      src={safeSrc}
      alt={alt}
      width={width}
      height={height}
      preview={preview}
      className={className}
      fallback={fallback}
      {...rest}
    />
  );
}
