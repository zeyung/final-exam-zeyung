import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  return <header><nav className="container">
    <Link to="/" className="brand">Study Hub</Link>
    <NavLink end to="/">Home</NavLink>
    <NavLink to="/resources">Resources</NavLink>
  </nav></header>
}
