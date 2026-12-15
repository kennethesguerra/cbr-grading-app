import { ArrowRight, ClipboardCheck } from 'lucide-react'

export function RatingPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">Assessment</span>
          <h1>Rating</h1>
          <p>Evaluate work consistently with reusable rating criteria.</p>
        </div>
      </header>

      <section className="empty-state">
        <span className="empty-icon">
          <ClipboardCheck aria-hidden="true" />
        </span>
        <span className="eyebrow">Coming next</span>
        <h2>Your rating workspace starts here</h2>
        <p>
          This area is ready for rubrics, student submissions, and structured
          feedback when the grading workflow is added.
        </p>
        <button className="secondary-button" type="button" disabled>
          Create first rubric
          <ArrowRight aria-hidden="true" />
        </button>
        <small>Rubric creation will be available in a future iteration.</small>
      </section>
    </div>
  )
}
