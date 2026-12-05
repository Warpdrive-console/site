import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page-head wrap">
      <h1>There's no page at this address</h1>
      <p className="lede">The link might be old, or the address might have a typo.</p>
      <div className="actions">
        <Link className="gel" to="/">Go to the home page</Link>
      </div>
    </section>
  )
}
