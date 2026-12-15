import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  FilePenLine,
  Users,
} from 'lucide-react'

const metrics = [
  {
    label: 'Active courses',
    value: '4',
    note: 'This semester',
    icon: BookOpen,
  },
  {
    label: 'Students',
    value: '128',
    note: 'Across all courses',
    icon: Users,
  },
  {
    label: 'To be graded',
    value: '23',
    note: '3 due this week',
    icon: FilePenLine,
  },
]

export function DashboardPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>Good evening, Professor.</h1>
          <p>Here is what is happening across your courses.</p>
        </div>
        <button className="secondary-button" type="button">
          View academic calendar
          <ArrowUpRight aria-hidden="true" />
        </button>
      </header>

      <section className="metric-grid" aria-label="Course summary">
        {metrics.map(({ label, value, note, icon: Icon }) => (
          <article className="metric-card" key={label}>
            <div className="metric-heading">
              <span>{label}</span>
              <Icon aria-hidden="true" />
            </div>
            <strong>{value}</strong>
            <small>{note}</small>
          </article>
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Priority</span>
              <h2>Grading queue</h2>
            </div>
            <button type="button" className="link-button">
              View all
            </button>
          </div>
          <div className="queue-list">
            <article>
              <span className="course-code">CS 301</span>
              <div>
                <strong>Case Analysis: System Design</strong>
                <small>12 submissions · Due Dec 15</small>
              </div>
              <span className="status warning">
                <Clock3 aria-hidden="true" /> Pending
              </span>
            </article>
            <article>
              <span className="course-code">IT 204</span>
              <div>
                <strong>Midterm Reflection</strong>
                <small>11 submissions · Due Dec 18</small>
              </div>
              <span className="status neutral">
                <FilePenLine aria-hidden="true" /> Draft
              </span>
            </article>
          </div>
        </section>

        <section className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Recent</span>
              <h2>Activity</h2>
            </div>
          </div>
          <div className="activity-item">
            <span className="activity-icon">
              <CheckCircle2 aria-hidden="true" />
            </span>
            <p>
              <strong>Database rubric published</strong>
              <small>CS 301 · 2 hours ago</small>
            </p>
          </div>
          <div className="activity-item">
            <span className="activity-icon">
              <Users aria-hidden="true" />
            </span>
            <p>
              <strong>3 students joined your course</strong>
              <small>IT 204 · Yesterday</small>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
