import Splits from '../components/Splits.jsx'
import { links, engines } from '../config'
import '../styles/developers.css'
import '../styles/splits.css'

const steps = [
  {
    title: 'Build',
    body: 'Make your game with the engine you already like, web or native. No dev kit to buy and no application to fill in.',
  },
  {
    title: 'Sideload',
    body: 'Put builds straight onto your own Warpdrive to test them on the real screen and real controls.',
  },
  {
    title: 'Share',
    body: 'Publish free builds to the homebrew store any time, and get feedback in originChats while you work.',
  },
  {
    title: 'Release',
    body: 'Submit to the Warpdrive store. Sell digitally and keep 90%, or press cartridges and keep 75%.',
  },
]

export default function Developers() {
  return (
    <>
      <header className="page-head wrap">
        <h1>Make games for Warpdrive, for free</h1>
        <p className="lede">
          No kit to buy, nothing to apply for, no gatekeeping. If you can build it, you can
          run it on Warpdrive and share it.
        </p>
      </header>

      <section className="section">
        <div className="wrap">
          <h2>Bring the engine you already use</h2>
          <p className="runtime-lede">
            Warpdrive gives web and native developers the same footing: a built-in web
            runtime for HTML5 exports, and Android binary support for everything that
            compiles. If your engine ships either, it ships here.
          </p>
          <div className="runtimes">
            <article className="runtime glass">
              <h3>Web games</h3>
              <ul>
                {engines.web.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </article>
            <article className="runtime glass">
              <h3>Android builds</h3>
              <ul>
                {engines.native.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </article>
          </div>
          <p className="runtime-note">
            These are the engines we've tested. Anything else that exports HTML5 or an
            Android build should run too. We're also writing SDKs for some of these
            engines, and one for building your own console frontend. They're all on{' '}
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap dev-target">
          <div className="target-screen" aria-hidden="true">
            <span>720</span>
            <span>720</span>
          </div>
          <div>
            <h2>One machine to design for</h2>
            <p>
              Every Warpdrive pairs a Snapdragon 778G-class chip with 8 GB of LPDDR4X, a
              720 × 720 square display, two Hall effect sticks and two analog triggers.
              Design for one screen and one set of controls, and it plays the way you meant
              on every unit.
            </p>
            <p>
              There's enough headroom that a jam build runs fine out of the box, and enough
              of a ceiling that optimizing a bigger game really pays off.
            </p>
            <p>
              Square makes some things easier than you'd think: UI fits without
              letterboxing, and pixel art scales cleanly at 2×, 3× and 4×.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split-band glass">
          <div>
            <h2>You made it, you keep most of it</h2>
            <p>
              Physical cartridges have a different split from digital titles, and homebrew
              is always free to publish.
            </p>
          </div>
          <Splits />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>From idea to release</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-num chrome" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap dev-accounts glass">
          <div>
            <h2>Your players are already signed in</h2>
            <p>
              Warpdrive accounts are Rotur accounts. Your game can show a player's name and
              avatar, read their friends list and give out badges, and you don't have to
              build sign-up, passwords or moderation. Your game's website can use Sign in
              with Rotur too.
            </p>
          </div>
          <div className="dev-links">
            <a className="btn-glass" href={links.roturDocs} target="_blank" rel="noreferrer">Read the Rotur docs</a>
            <a className="btn-glass" href={links.originChats} target="_blank" rel="noreferrer">Open originChats</a>
          </div>
        </div>
      </section>

      <section className="section join">
        <div className="wrap join-inner">
          <h2>Ask anything, share everything</h2>
          <p>
            The team and other developers hang out in the Discord. The SDKs, issues and
            examples live on GitHub.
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
