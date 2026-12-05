import { Link } from 'react-router-dom'
import '../styles/gamers.css'

const callouts = [
  {
    title: 'Hall effect analog triggers',
    sub: 'Magnetic, so no drift',
    point: [505, 182],
    label: [40, 92],
    side: 'left',
  },
  {
    title: 'Hall effect sticks',
    sub: 'No drift here either',
    point: [475, 415],
    label: [40, 400],
    side: 'left',
  },
  {
    title: '720 × 720 display',
    sub: '3.95 in, 258 ppi',
    point: [1150, 300],
    label: [1540, 230],
    side: 'right',
  },
  {
    title: 'Side buttons',
    sub: 'Volume and power',
    point: [1478, 545],
    label: [1540, 560],
    side: 'right',
  },
  {
    title: 'Cartridge slot',
    sub: 'Along the bottom edge',
    point: [900, 828],
    label: [900, 920],
    side: 'bottom',
  },
]

function calloutPath({ point, label, side }) {
  const [px, py] = point
  const [lx, ly] = label
  if (side === 'left') {
    return `M${px},${py} L${lx + 330},${ly} L${lx},${ly}`
  }
  if (side === 'right') {
    return `M${px},${py} L${lx - 20},${ly} L${lx + 230},${ly}`
  }
  return `M${px},${py} L${lx},${ly - 44}`
}

const screens = [
  { name: 'Warpdrive', ppi: 258 },
  { name: '24-inch 4K monitor', ppi: 184 },
]

const SAMPLE_MM = 2
const TILE_PX = 240

function pixelPitch(ppi) {
  const pixelsInSample = (SAMPLE_MM * ppi) / 25.4
  return TILE_PX / pixelsInSample
}

export default function Gamers() {
  return (
    <>
      <header className="page-head wrap">
        <h1>The Warpdrive, part by part</h1>
        <p className="lede">
          A square screen, Hall effect sticks and triggers, and a cartridge slot along
          the bottom edge.
        </p>
      </header>

      <section className="section diagram-section">
        <div className="wrap">
          <figure className="diagram glass">
            <svg viewBox="0 0 1800 980" role="img" aria-labelledby="diagram-title">
              <title id="diagram-title">Warpdrive front view with its main parts labelled</title>
              <image href="/img/wd01-front.webp" x="310" y="170" width="1180" height="659" />
              {callouts.map((c) => {
                const [px, py] = c.point
                const [lx, ly] = c.label
                const anchor = c.side === 'bottom' ? 'middle' : 'start'
                return (
                  <g key={c.title} className="callout">
                    <path d={calloutPath(c)} />
                    <circle cx={px} cy={py} r="7" />
                    <text x={lx} y={ly - 14} textAnchor={anchor} className="callout-title">{c.title}</text>
                    <text x={lx} y={ly + 26} textAnchor={anchor} className="callout-sub">{c.sub}</text>
                  </g>
                )
              })}
            </svg>
            <ul className="diagram-list">
              {callouts.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong> {c.sub}
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap density">
          <div className="density-copy">
            <h2>Sharper than a 4K monitor</h2>
            <p>
              The screen is 720 by 720 pixels in 3.95 inches, which works out to 258
              pixels per inch. A 24-inch 4K monitor has 184 ppi. Small text stays readable,
              and pixel art scales without blurring.
            </p>
          </div>
          <div className="density-tiles">
            {screens.map((screen) => {
              const pitch = pixelPitch(screen.ppi)
              return (
                <figure key={screen.name} className="tile">
                  <div
                    className="tile-grid"
                    style={{ backgroundSize: `${pitch}px ${pitch}px` }}
                    aria-hidden="true"
                  />
                  <figcaption>
                    <strong>{screen.ppi} ppi</strong>
                    {screen.name}
                  </figcaption>
                </figure>
              )
            })}
            <p className="tile-note">The same 2 mm of each screen, magnified.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap pillars">
          <article>
            <h2>Cartridges and downloads</h2>
            <p>
              A cartridge plays straight from the slot, and you can lend it, trade it or
              keep it on a shelf. A downloaded game is tied to your Rotur account and keeps
              working without a subscription.
            </p>
          </article>
          <article>
            <h2>Change how it looks</h2>
            <p>
              The themes and frontends store has free skins, layouts and full replacement interfaces
              made by other players. The homebrew store is right next to it, and you can
              copy your own projects onto the handheld whenever you like.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap feel glass">
          <div>
            <h2>Built for long sessions</h2>
            <p>
              The sticks and analog triggers use Hall effect sensors, which read position
              with magnets. Nothing rubs inside, so they don't wear down and start to
              drift. The grips curve into your palms, and the triggers sit under your
              fingers.
            </p>
          </div>
          <div className="battery">
            <p className="chrome battery-num">7 h</p>
            <p>Of play on demanding games. Lighter games last longer.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap friends">
          <h2>Play with friends</h2>
          <p>
            Warpdrive uses Rotur accounts, so your profile, friends and badges are the same
            on the handheld and on the web. Chat happens in originChats.
          </p>
          <Link className="gel" to="/account">Sign in with Rotur</Link>
        </div>
      </section>
    </>
  )
}
