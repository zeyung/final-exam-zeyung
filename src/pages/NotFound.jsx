import { Link } from 'react-router-dom'

export default function NotFound() {
  return <section className="hero"><h1>404 - Page Not Found</h1><p>This page could not be found.</p><Link className="btn" to="/">Return Home</Link></section>
}
