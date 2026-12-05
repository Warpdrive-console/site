import Splits from '../components/Splits.jsx'
import { links, engines } from '../config'
import '../styles/developers.css'
import '../styles/splits.css'

const steps = [
  {
    title: 'Build',
    body: 'Make your game in any engine that exports to the web or to Android.',
  },
  {
    title: 'Sideload',
    body: 'Copy builds onto your own Warpdrive and test them on the real screen and controls.',
  },
  {
    title: 'Share',
    body: 'Post free builds to the homebrew store whenever you want, and ask for feedback in originChats.',
  },
  {
    title: 'Release',
    body: 'Submit your game to the Warpdrive store. You keep 90% of digital sales and 75% of cartridge sales.',
  },
]

export default function Developers() {
  return (
    <>
      <header className="page-head wrap">
        <h1>Make games for Warpdrive</h1>
        <p className="lede">
          It's free. There's no dev kit to buy, you don't have to apply, and you can use
          the engine you already know.
        </p>
      </header>

      <section className="section">
        <div className="wrap">
          <h2>Bring your own engine</h2>
          <p className="runtime-lede">
            Warpdrive runs web games in a built-in browser engine, and native games as
            Android builds. If your engine exports to either, your game will run.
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
            <h2>One machine to test on</h2>
            <p>
              Every Warpdrive has the same hardware: a Snapdragon 778G-class chip, 8 GB of
              LPDDR4X, a 720 × 720 screen, two Hall effect sticks and two analog triggers.
              If it runs well on yours, it runs well on everyone's.
            </p>
            <p>
              A jam game runs fine without any tuning. A bigger game will need some
              optimizing, and the fixed hardware makes that work go further.
            </p>
            <p>
              The square screen fits UI without letterboxing, and pixel art scales cleanly
              at 2×, 3× and 4×.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split-band glass">
          <div>
            <h2>What you keep</h2>
            <p>
              Digital and cartridge sales split differently. Publishing to the homebrew
              store is free.
            </p>
          </div>
          <Splits />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>From first build to release</h2>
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
          <h2>Stuck on something?</h2>
          <p>
            Ask on Discord, where the team and other developers hang out. The SDKs, issues
            and examples are on GitHub.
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
