import { lazy } from 'react'
import { Link } from 'react-router-dom'
import Splits from '../components/Splits.jsx'
import { links } from '../config'
import '../styles/home.css'
import '../styles/splits.css'

const Hero3D = lazy(() => import('../components/Hero3D.jsx'))

const heroImg = (
  <img
    className="hero-device"
    src="/img/wd01-hero.webp"
    width="1400"
    height="1050"
    alt="The Warpdrive handheld, angled toward the viewer"
  />
)

const engineRow = ['TurboWarp', 'Godot', 'Unity', 'GameMaker', 'Construct', 'GDevelop', 'GB Studio', 'PICO-8']

const stores = [
  {
    name: 'Warpdrive store',
    tag: 'Curated',
    body: 'Finished games, checked by us before they go up. Buy them as downloads or on cartridge.',
  },
  {
    name: 'Homebrew store',
    tag: 'Open',
    body: 'Experiments, tools and unfinished projects. Free to publish and free to browse.',
  },
  {
    name: 'Themes and frontends',
    tag: 'Free',
    body: 'Skins, layouts and full replacement frontends made by other players. Install one, and remove it whenever you like.',
  },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="sky-clouds" aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-square glass">
            <h1>A handheld with a cartridge slot</h1>
            <p className="lede">
              Warpdrive plays cartridges and downloaded games from one library. Put your own
              games on it, reskin the whole interface, and play with friends.
            </p>
            <div className="actions">
              <Link className="gel" to="/gamers">See the handheld</Link>
              <Link className="btn-glass" to="/developers">Make games for it</Link>
            </div>
          </div>
          <Hero3D fallback={heroImg} />
        </div>
        <div className="horizon" aria-hidden="true" />
      </section>

      <section className="engine-strip" aria-labelledby="engines-label">
        <div className="wrap engine-row">
          <span id="engines-label" className="engine-label">Runs games made in</span>
          <ul>
            {engineRow.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <Link className="text-link" to="/developers">See more engines</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap keep">
          <h2>Yours to keep</h2>
          <ul className="keep-list">
            <li>
              <h3>Cartridges and downloads</h3>
              <p>
                Games come on cartridges or as downloads, and both end up in the same library.
                There's no subscription, so a game you bought keeps working whatever happens
                to the store.
              </p>
            </li>
            <li>
              <h3>Change the interface</h3>
              <p>Install themes, new layouts or a whole replacement frontend.</p>
            </li>
            <li>
              <h3>Sideload anything</h3>
              <p>
                Homebrew, prototypes, your friend's jam game. Copy it over and it runs,
                with no unlocking and no fee.
              </p>
            </li>
            <li>
              <h3>Play with friends</h3>
              <p>
                Sign in with Rotur to see your friends, and chat in originChats on the
                handheld or in a browser.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section stores">
        <div className="wrap">
          <h2>Three stores</h2>
          <ul className="store-menu glass">
            {stores.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.body}</p>
                <span className="store-tag">{s.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section hardware">
        <div className="wrap hardware-grid">
          <img
            className="hardware-device"
            src="/img/wd01-back.webp"
            width="1400"
            height="1050"
            loading="lazy"
            alt="The back of the Warpdrive, showing its contoured grips and analog triggers"
          />
          <div>
            <h2>Under the shell</h2>
            <dl className="specs">
              <div>
                <dt className="chrome">258 ppi</dt>
                <dd>
                  720 × 720 pixels on a 3.95-inch square screen. A 24-inch 4K monitor
                  has 184 ppi.
                </dd>
              </div>
              <div>
                <dt className="chrome">8 GB</dt>
                <dd>Of LPDDR4X memory, next to a Snapdragon 778G-class chip.</dd>
              </div>
              <div>
                <dt className="chrome">7 h</dt>
                <dd>Of play on demanding games. Lighter games last longer.</dd>
              </div>
            </dl>
            <Link className="text-link" to="/gamers">More about the hardware</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split-band glass">
          <div>
            <h2>You keep most of each sale</h2>
            <p>
              Making games for Warpdrive is free. There's no dev kit to buy and no
              application to fill in.
            </p>
            <Link className="text-link" to="/developers">How to make games for it</Link>
          </div>
          <Splits />
        </div>
      </section>

      <section className="section join">
        <div className="wrap join-inner">
          <h2>Come say hi</h2>
          <p>
            Warpdrive is built in the open. The team hangs out on Discord, and the code
            is on GitHub.
          </p>
          <div className="actions">
            <a className="gel" href={links.discord} target="_blank" rel="noreferrer">Join the Discord</a>
            <a className="btn-glass" href={links.github} target="_blank" rel="noreferrer">View on GitHub</a>
          </div>
        </div>
      </section>
    </>
  )
}
