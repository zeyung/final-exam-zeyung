import { Link } from 'react-router-dom'

export default function ResourceCard({ resource }) {
  const { id, title, course, type, difficulty, description, rating } = resource
  return <article className="card">
    <h3>{title}</h3>
    <div className="tags"><span>{course}</span><span>{type}</span><span>{difficulty}</span></div>
    <p className="excerpt">{description}</p>
    <footer><span>⭐ {rating}</span><Link to={'/resources/' + id} aria-label={'View details for ' + title}>View Details →</Link></footer>
  </article>
}
