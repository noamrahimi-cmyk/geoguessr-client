// Interfaces
import { ResultItem } from '@/interfaces';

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

  async submit(s3Url: string, zone: string, imageType: string): Promise<ResultItem[]> {
    console.log('[Submit API] Sending:', { s3Url, zone, imageType });

    await delay(500);

    // Mock response — replace with real API call when ready
    const results: ResultItem[] = [
      {
        stars: 3,
        coordinates: ['31.7683', '35.2137'],
        image: `https://picsum.photos/seed/${Date.now() + 1}/400/300`,
        dateTaken: '2024-03-15',
      },
      {
        stars: 1,
        coordinates: ['31.7720', '35.2200'],
        image: `https://picsum.photos/seed/${Date.now() + 2}/400/300`,
        dateTaken: '2024-01-08',
      },
      {
        stars: 2,
        coordinates: ['31.7650', '35.2080'],
        image: `https://picsum.photos/seed/${Date.now() + 3}/400/300`,
        dateTaken: '2023-11-22',
      },
    ];

    console.log('[Submit API] Done, received', results.length, 'results');

    return results;
  },
};
