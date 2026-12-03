import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// The fallback social card, drawn at build time for pages that have no image
// of their own. Articles with an imported image keep using that image.
//
// The homepage illustration runs along the bottom. Its top-left is empty, so
// the text sits there: full width above the lamp, a narrower column beside it.
const size = { width: 1200, height: 630 }

// The desk line spans x 8 to 1210 of the illustration and sits at y 415. It is
// scaled so the line runs margin to margin, 46px above the bottom edge.
const HERO = {
  width: 1312,
  height: 467,
  deskLeft: 8,
  deskRight: 1210,
  deskY: 415,
}
const MARGIN = 64
const heroScale = (size.width - 2 * MARGIN) / (HERO.deskRight - HERO.deskLeft)
const heroLeft = MARGIN - HERO.deskLeft * heroScale
const heroTop = 584 - HERO.deskY * heroScale

const images = Promise.all([
  readFile(join(process.cwd(), 'src/images/bg-new.svg'), 'base64'),
  readFile(join(process.cwd(), 'src/images/og/avatar.jpg'), 'base64'),
])

// Keeps whole sentences when they fit, and falls back to whole words.
function clip(text: string, max: number) {
  if (text.length <= max) {
    return text
  }

  const cut = text.slice(0, max)
  const sentenceEnd = Math.max(
    cut.lastIndexOf('. '),
    cut.lastIndexOf('? '),
    cut.lastIndexOf('! '),
  )

  if (sentenceEnd >= 40) {
    return cut.slice(0, sentenceEnd + 1)
  }

  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

// Sized so the title stays on two lines and clear of the lamp.
function titleSize(title: string) {
  if (title.length <= 26) return 88
  if (title.length <= 46) return 72
  if (title.length <= 64) return 60
  if (title.length <= 88) return 50
  return 44
}

export async function ogCard({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  const [hero, avatar] = await images

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: `52px ${MARGIN}px 0`,
        background: '#000',
        color: '#f4f4f5',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={`data:image/svg+xml;base64,${hero}`}
        width={HERO.width * heroScale}
        height={HERO.height * heroScale}
        style={{ position: 'absolute', left: heroLeft, top: heroTop }}
      />
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          src={`data:image/jpeg;base64,${avatar}`}
          width={52}
          height={52}
          style={{ borderRadius: 26 }}
        />
        <div style={{ marginLeft: 16, fontSize: 24, color: '#c3c6cc' }}>
          Dylan Bourgeois
        </div>
      </div>
      <div
        style={{
          marginTop: 26,
          maxWidth: 1060,
          fontSize: titleSize(title),
          lineHeight: 1.08,
          letterSpacing: '-0.03em',
          wordSpacing: '-0.06em',
          textWrap: 'balance',
        }}
      >
        {title}
      </div>
      {subtitle && title.length <= 88 && (
        <div
          style={{
            marginTop: 20,
            maxWidth: 610,
            fontSize: 25,
            lineHeight: 1.36,
            color: '#a3a8b0',
          }}
        >
          {clip(subtitle, 110)}
        </div>
      )}
    </div>,
    size,
  )
}
