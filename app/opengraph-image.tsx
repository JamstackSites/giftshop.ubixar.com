import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '../lib/site';

const size = { width: 1200, height: 630 };
export const dynamic = 'force-static';

export function generateImageMetadata() {
  return [{
    id: 'card.png',
    alt: `A ribbon-wrapped parcel beside the name ${site.name}`,
    contentType: 'image/png',
    size,
  }];
}

export default async function OpenGraphImage() {
  const caprasimo = await readFile(join(process.cwd(), 'node_modules/@fontsource/caprasimo/files/caprasimo-latin-400-normal.woff'));
  const nameSize = Math.min(82, Math.floor(4100 / [...site.name].length));
  return new ImageResponse(
    (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 72,
        background: '#f7efe0',
        color: '#1f2430',
      }}>
        <div style={{
          position: 'absolute',
          top: 34,
          left: 34,
          width: size.width - 68,
          height: size.height - 68,
          border: '3px dashed #a87942',
          borderRadius: 12,
        }} />
        <div style={{ display: 'flex', flexDirection: 'column', width: 680, paddingRight: 36 }}>
          <div style={{ alignSelf: 'flex-start', background: '#1c5559', color: '#fffbf4', padding: '9px 17px', fontSize: 22 }}>
            INDEPENDENT SHOP
          </div>
          <div style={{ fontFamily: 'Caprasimo', fontSize: nameSize, lineHeight: 1.08, marginTop: 24, wordBreak: 'break-word' }}>
            {site.name}
          </div>
          <div style={{ fontSize: 30, marginTop: 20 }}>Gifts &amp; homewares</div>
        </div>
        <div style={{
          position: 'relative',
          display: 'flex',
          width: 316,
          height: 234,
          border: '5px solid #1f2430',
          borderRadius: 7,
          background: '#ecd4aa',
          transform: 'rotate(-5deg)',
        }}>
          <div style={{ position: 'absolute', top: 45, width: '100%', borderTop: '5px solid #1f2430' }} />
          <div style={{ position: 'absolute', top: 94, width: '100%', height: 41, background: '#973b51' }} />
          <div style={{ position: 'absolute', left: 135, width: 41, height: '100%', background: '#973b51' }} />
          <div style={{ position: 'absolute', top: -51, left: 75, width: 83, height: 48, border: '13px solid #973b51', borderRadius: 26, transform: 'rotate(19deg)' }} />
          <div style={{ position: 'absolute', top: -51, left: 155, width: 83, height: 48, border: '13px solid #973b51', borderRadius: 26, transform: 'rotate(-19deg)' }} />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Caprasimo', data: caprasimo }] },
  );
}
