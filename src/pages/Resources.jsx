import { resourcesUrl, useFetch } from '../hooks/useFetch'
import ResourceCard from '../components/ResourceCard'
import LoadingSpinner from '../components/LoadingSpinner'

export default function Resources() {
  const { data, loading, error } = useFetch(resourcesUrl)
  if (loading) return <LoadingSpinner />
  if (error) return <section className="error" role="alert"><h2>Oops! Something went wrong</h2>Unable to load resources. {error}</section>
  return <><h1>Study Resources</h1><p className="intro">Browse our collection of {data.length} curated study materials</p>
    <div className="grid">{data.map(resource => <ResourceCard key={resource.id} resource={resource} />)}</div>
  </>
}
