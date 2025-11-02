export const IMAGE_STATUS = {
  IDLE: 'idle',
  CREATE: 'create_image',
  UPDATE: 'update_image',
  REMOVE: 'remove_image',
};

export const createImageState = (
  url = null,
  status = IMAGE_STATUS.IDLE,
  file = null
) => ({
  url,
  status,
  file,
});
