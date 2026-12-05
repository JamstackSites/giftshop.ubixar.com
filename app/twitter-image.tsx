import OpenGraphImage, { generateImageMetadata as shareImageMetadata } from './opengraph-image';

export const dynamic = 'force-static';

export function generateImageMetadata() {
  return shareImageMetadata();
}

export default OpenGraphImage;
