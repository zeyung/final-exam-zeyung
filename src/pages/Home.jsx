import { Link } from 'react-router-dom'

const features = [
  ['📚 Diverse Resources', 'Textbooks, video courses, tutorials, and official documentation'],
  ['🎓 Multiple Courses', 'Resources for INFO 153A, CS 61A, DATA 100, and more'],
  ['⭐ Highly Rated', 'Explore resources rated by students'],
  ['📊 All Levels', 'Beginner to advanced materials for every learning stage'],
]

export default function Home() {
  return <>
    <section className="hero"><h1>Welcome to UC Berkeley Study Resources Hub</h1><p>Discover curated learning materials for your courses</p></section>
    <div className="reading">
      <h2>About Study Hub</h2><p>Explore textbooks, courses, and guides selected for UC Berkeley classes.</p>
      <h2>What You'll Find</h2>
      <div className="grid">{features.map(([title, description]) =>
        <section className="feature" key={title}><h3>{title}</h3>{description}</section>
      )}</div>
      <section className="cta"><h2>Ready to Start Learning?</h2><p>Find study resources for your courses.</p><Link className="btn" to="/resources">Browse Resources</Link></section>
    </div>
  </>
}
