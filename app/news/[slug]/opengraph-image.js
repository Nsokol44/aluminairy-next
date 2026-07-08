import { ImageResponse } from 'next/og';
import { posts } from '../../../lib/content';

export const runtime = 'nodejs';
export const alt = 'AluminAiry article';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage({ params }) {
  const post = posts.find((p) => p.slug === params.slug);
  const title = post?.title || 'AluminAiry';
  const category = post?.category || 'Clean Energy';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #050a14 0%, #0f1d35 100%)',
          padding: '70px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              background: '#38bdf8',
              display: 'flex',
            }}
          />
          <div style={{ color: '#ffffff', fontSize: '34px', fontWeight: 700, letterSpacing: '1px' }}>
            AluminAiry
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              color: '#38bdf8',
              fontSize: '24px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '3px',
              marginBottom: '20px',
            }}
          >
            {category}
          </div>
          <div
            style={{
              color: '#ffffff',
              fontSize: '58px',
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: '1000px',
            }}
          >
            {title}
          </div>
        </div>

        <div style={{ color: '#8ba0bf', fontSize: '26px' }}>
          Aluminum-Air Battery Technology · Clean Energy
        </div>
      </div>
    ),
    { ...size }
  );
}
