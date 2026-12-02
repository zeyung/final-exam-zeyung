import { Link, useParams } from 'react-router-dom'
import { resourcesUrl, useFetch } from '../hooks/useFetch'
import LoadingSpinner from '../components/LoadingSpinner'

export default function ResourceDetail() {
  const { id } = useParams()
  const { data, loading, error } = useFetch(resourcesUrl + '/' + encodeURIComponent(id))
  if (loading) return <LoadingSpinner />
  return <><Link to="/resources">← Back to Resources</Link>
    {error ? <section className="error" role="alert"><h2>Unable to load resource</h2>{error}</section> :
      <article className="reading detail">
        <h1>{data.title}</h1>
        <div className="tags">{[data.course, data.type, data.platform, data.difficulty].map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="facts"><span><b>Rating</b> ⭐ {data.rating}/5.0</span><span><b>Duration</b> {data.duration}</span><span><b>Instructor</b> {data.instructor}</span></div>
        <h2>Description</h2><p>{data.description}</p>
        <h2>Topics Covered</h2><div className="topics">{data.topics.map(topic => <span key={topic}>{topic}</span>)}</div>
        <p className="intro"><a className="btn" href={data.url} target="_blank" rel="noreferrer">Visit Resource →</a></p>
      </article>}
  </>
}
