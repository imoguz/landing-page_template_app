export const getImageUrl = (url) => {
  if (!url || typeof url !== 'string') return null;

  // Local public images
  if (url.startsWith('/images/')) return url;

  if (/^https?:\/\//i.test(url)) return url;

  const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(
    '/api/v1',
    ''
  );
  if (!backendBaseUrl) return url;

  const cleanUrl = url.startsWith('/') ? url : `/${url}`;
  return `${backendBaseUrl}${cleanUrl}`;
};

export const prepareImageData = (imageState, existingUrl) => {
  if (imageState.status === 'remove') {
    return null;
  }
  if (imageState.file) {
    return 'UPLOAD_NEW';
  }
  return existingUrl || null;
};

export const appendImageToFormData = (formData, imageState, fieldName) => {
  if (imageState.file) {
    formData.append(fieldName, imageState.file);
  }
};
