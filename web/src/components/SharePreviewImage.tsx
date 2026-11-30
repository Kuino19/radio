interface SharePreviewImageProps {
  eyebrow: string
  title: string
  description: string
  path: string
}

export function SharePreviewImage({ eyebrow, title, description, path }: SharePreviewImageProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 76px',
        color: '#F4EFE8',
        background: 'linear-gradient(135deg, #0E0D0C 0%, #211B12 100%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            width: 48,
            height: 48,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 14,
            color: '#0E0D0C',
            background: '#F2B544',
            fontSize: 25,
            fontWeight: 800,
          }}
        >
          L
        </div>
        <div style={{ color: '#F4EFE8', fontSize: 25, fontWeight: 700, letterSpacing: 2 }}>LISNR</div>
        <div style={{ color: '#F2B544', fontSize: 18, letterSpacing: 2, marginLeft: 12 }}>{eyebrow}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 1020 }}>
        <div style={{ fontSize: 64, lineHeight: 1.08, fontWeight: 800, overflow: 'hidden' }}>{title}</div>
        <div style={{ color: '#C3BAAD', fontSize: 25, lineHeight: 1.35, overflow: 'hidden' }}>{description}</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ color: '#F2B544', fontSize: 20 }}>Listen live. Stay connected.</div>
        <div style={{ color: '#A39B91', fontSize: 18 }}>{path}</div>
      </div>
    </div>
  )
}
