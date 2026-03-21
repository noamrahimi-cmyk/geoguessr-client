import { PixelCrop } from 'react-image-crop';

/**
 * Crops a displayed image using react-image-crop's PixelCrop coordinates,
 * then rotates the cropped result by `rotation` degrees.
 *
 * Step 1 – crop: uses scaleX/scaleY to map from CSS pixels → natural pixels.
 * Step 2 – rotate: renders the cropped image on a correctly-sized rotated canvas.
 */
export const getCroppedImg = (
  image: HTMLImageElement,
  pixelCrop: PixelCrop,
  rotation = 0,
): Promise<Blob> => {
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;

  // --- Step 1: crop ---
  const cropCanvas = document.createElement('canvas');
  cropCanvas.width = Math.round(pixelCrop.width * scaleX);
  cropCanvas.height = Math.round(pixelCrop.height * scaleY);

  const cropCtx = cropCanvas.getContext('2d');
  if (!cropCtx) throw new Error('Failed to get canvas 2D context');

  cropCtx.drawImage(
    image,
    Math.round(pixelCrop.x * scaleX),
    Math.round(pixelCrop.y * scaleY),
    cropCanvas.width,
    cropCanvas.height,
    0,
    0,
    cropCanvas.width,
    cropCanvas.height,
  );

  // Skip rotation step if not needed
  if (rotation === 0) {
    return new Promise((resolve, reject) =>
      cropCanvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('canvas.toBlob returned null'))),
        'image/jpeg',
        0.92,
      ),
    );
  }

  // --- Step 2: rotate the cropped result ---
  const rad = (rotation * Math.PI) / 180;
  const { width: w, height: h } = cropCanvas;

  // Canvas size that fits the rotated bounding box
  const rotW = Math.abs(w * Math.cos(rad)) + Math.abs(h * Math.sin(rad));
  const rotH = Math.abs(w * Math.sin(rad)) + Math.abs(h * Math.cos(rad));

  const rotCanvas = document.createElement('canvas');
  rotCanvas.width = Math.round(rotW);
  rotCanvas.height = Math.round(rotH);

  const rotCtx = rotCanvas.getContext('2d');
  if (!rotCtx) throw new Error('Failed to get canvas 2D context');

  rotCtx.translate(rotW / 2, rotH / 2);
  rotCtx.rotate(rad);
  rotCtx.drawImage(cropCanvas, -w / 2, -h / 2);

  return new Promise((resolve, reject) =>
    rotCanvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('canvas.toBlob returned null'))),
      'image/jpeg',
      0.92,
    ),
  );
};
