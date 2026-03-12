const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock upload service.
 * Simulates a 1.5s API call, then returns a fake S3 image URL.
 * Replace the internals with a real fetch/axios call when the API is ready.
 */
export const uploadService = {
  async upload(file: File | Blob): Promise<string> {
    const fileName = file instanceof File ? file.name : 'cropped-image.jpg';

    console.log('[Upload API] Sending:', {
      fileName,
      sizeKB: `${(file.size / 1024).toFixed(1)} KB`,
    });

    await delay(1500);

    // Use picsum with a time-based seed so each upload returns a visually different image
    const seed = Date.now();
    const url = `https://picsum.photos/seed/${seed}/900/600`;

    console.log('[Upload API] Received:', { url });

    return url;
  },

  async submit(s3Url: string, zone: string, imageType: string): Promise<void> {
    console.log('[Submit API] Sending:', { s3Url, zone, imageType });

    await delay(500);

    console.log('[Submit API] Done');
  },
};
