import { ImageResponse } from 'next/og';

export const alt = 'Antón Doporto — Full-stack & AI developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#ffffff',
          color: '#0a0a0a',
          padding: '64px 72px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, letterSpacing: 1 }}>
          <span>ARTABRO</span>
          <span>A CORUÑA, GALICIA</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 168, fontWeight: 700, lineHeight: 0.9, letterSpacing: -7 }}>
          <span>ANTÓN</span>
          <div style={{ display: 'flex' }}>
            <span>DOPORTO</span>
            <span style={{ color: '#e10600' }}>.</span>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 30, maxWidth: 900 }}>
          Computer Engineering student building AI tools, automations and the web.
        </div>
      </div>
    ),
    size
  );
}
