// Interfaces
import { ResultItem } from '@/interfaces';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock upload service.
 * Simulates a 1.5s API call, then returns a fake S3 image URL.
 * Replace the internals with a real fetch/axios call when the API is ready.
 */
export const uploadService = {
  async upload(_file: File | Blob): Promise<string> {
    await delay(1500);

    // Use picsum with a time-based seed so each upload returns a visually different image
    return `https://picsum.photos/seed/${Date.now}/900/600`;
  },

  async submit(_s3Url: string, _zone: string, _imageType: string): Promise<ResultItem[]> {
    await delay(500);

    // Mock response — replace with real API call when ready
    return [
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
  },
};
