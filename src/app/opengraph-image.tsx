import { ImageResponse } from 'next/og';

export const alt = 'Creative Portfolio — Muhammad Arif Murdiansyah';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#5B7AA3',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '64px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            backgroundColor: '#E2E4E9',
            color: '#004AAD',
            padding: '10px 24px',
            borderRadius: '6px',
            fontSize: '22px',
            fontWeight: 700,
            letterSpacing: '2px',
            marginBottom: '28px',
          }}
        >
          CREATIVE PORTFOLIO
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
            color: '#004AAD',
            padding: '36px 56px',
            border: '10px solid #004AAD',
            boxShadow: '0 24px 48px rgba(0, 25, 69, 0.28)',
          }}
        >
          <div
            style={{
              fontSize: '60px',
              fontWeight: 900,
              lineHeight: 1.1,
              color: '#004AAD',
            }}
          >
            Muhammad Arif Murdiansyah
          </div>
          <div
            style={{
              fontSize: '26px',
              fontWeight: 600,
              marginTop: '18px',
              color: '#B82124',
            }}
          >
            Frontend Developer · Next.js · Video Editing · Graphic Design
          </div>
          <div
            style={{
              fontSize: '20px',
              fontWeight: 500,
              marginTop: '14px',
              color: '#45464E',
            }}
          >
            Sistem dan Teknologi Informasi UNJ · www.kuroki.my.id
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
