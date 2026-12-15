import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Pencil, Plus, Trash2, UserRound, X } from 'lucide-react'
import type { Student, StudentInput } from '../../features/students/StudentClient'
import { supabaseStudentClient as studentClient } from '../../features/students/SupabaseStudentClient'

type ModalState =
  | { mode: 'create' }
  | { mode: 'edit'; student: Student }
  | null

type SelectValue = {
  selection: string
  custom: string
}

type StudentFormProps = {
  student?: Student
  options: {
    towns: string[]
    batches: string[]
    disciplines: string[]
  }
  onClose: () => void
  onSave: (input: StudentInput) => Promise<void>
}

const CUSTOM_VALUE = '__custom__'


function initialSelectValue(value?: string): SelectValue {
  return { selection: value ?? '', custom: '' }
}

function selectedValue(value: SelectValue): string {
  return value.selection === CUSTOM_VALUE ? value.custom.trim() : value.selection
}

function CategorySelect({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string
  label: string
  options: string[]
  value: SelectValue
  onChange: (value: SelectValue) => void
}) {
  return (
    <div className="student-field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        value={value.selection}
        onChange={(event) =>
          onChange({ ...value, selection: event.target.value })
        }
        required
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
        <option value={CUSTOM_VALUE}>Add a new value…</option>
      </select>
      {value.selection === CUSTOM_VALUE && (
        <input
          aria-label={`New ${label.toLowerCase()}`}
          value={value.custom}
          onChange={(event) => onChange({ ...value, custom: event.target.value })}
          placeholder={`Enter ${label.toLowerCase()}`}
          autoFocus
          required
        />
      )}
    </div>
  )
}

function StudentFormDialog({
  student,
  options,
  onClose,
  onSave,
}: StudentFormProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [firstname, setFirstname] = useState(student?.firstname ?? '')
  const [lastname, setLastname] = useState(student?.lastname ?? '')
  const [town, setTown] = useState(() => initialSelectValue(student?.town))
  const [batch, setBatch] = useState(() => initialSelectValue(student?.batch))
  const [discipline, setDiscipline] = useState(() =>
    initialSelectValue(student?.discipline),
  )
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)
    setError('')

    try {
      await onSave({
        firstname: firstname.trim(),
        lastname: lastname.trim(),
        town: selectedValue(town),
        batch: selectedValue(batch),
        discipline: selectedValue(discipline),
      })
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'The student could not be saved.',
      )
      setIsSaving(false)
    }
  }

  return (
    <dialog
      className="student-dialog"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault()
        if (!isSaving) onClose()
      }}
    >
      <div className="student-dialog-heading">
        <div>
          <span className="eyebrow">{student ? 'Edit record' : 'New record'}</span>
          <h2>{student ? 'Edit student' : 'Add student'}</h2>
          <p>Enter the student’s academic details below.</p>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={onClose}
          aria-label="Close student form"
          disabled={isSaving}
        >
          <X aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="student-form-grid">
          <div className="student-field">
            <label htmlFor="firstname">First name</label>
            <input
              id="firstname"
              name="firstname"
              value={firstname}
              onChange={(event) => setFirstname(event.target.value)}
              autoComplete="given-name"
              autoFocus
              required
            />
          </div>
          <div className="student-field">
            <label htmlFor="lastname">Last name</label>
            <input
              id="lastname"
              name="lastname"
              value={lastname}
              onChange={(event) => setLastname(event.target.value)}
              autoComplete="family-name"
              required
            />
          </div>
          <CategorySelect
            id="town"
            label="Town"
            options={options.towns}
            value={town}
            onChange={setTown}
          />
          <CategorySelect
            id="batch"
            label="Batch"
            options={options.batches}
            value={batch}
            onChange={setBatch}
          />
          <CategorySelect
            id="discipline"
            label="Discipline"
            options={options.disciplines}
            value={discipline}
            onChange={setDiscipline}
          />
        </div>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="student-dialog-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </button>
          <button className="primary-button" type="submit" disabled={isSaving}>
            {isSaving ? 'Saving…' : student ? 'Save changes' : 'Add student'}
          </button>
        </div>
      </form>
    </dialog>
  )
}

export function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [modal, setModal] = useState<ModalState>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<Student['id'] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    studentClient
      .list()
      .then((result) => {
        if (active) setStudents(result)
      })
      .catch((caughtError: unknown) => {
        if (active) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : 'Students could not be loaded.',
          )
        }
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const options = {
    towns: ['Maragondon', 'Magallanes'],
    batches: ['2026', '2025'],
    disciplines: ['OT', 'PT', 'SP'],
  }

  async function saveStudent(input: StudentInput) {
    if (modal?.mode === 'edit') {
      const updated = await studentClient.update(modal.student.id, input)
      setStudents((current) =>
        current.map((student) => (student.id === updated.id ? updated : student)),
      )
    } else {
      const created = await studentClient.create(input)
      setStudents((current) => [...current, created])
    }
    setModal(null)
  }

  async function deleteStudent(student: Student) {
    const confirmed = window.confirm(
      `Delete ${student.firstname} ${student.lastname}? This action cannot be undone.`,
    )
    if (!confirmed) return

    setDeletingId(student.id)
    setError('')
    try {
      await studentClient.remove(student.id)
      setStudents((current) =>
        current.filter((currentStudent) => currentStudent.id !== student.id),
      )
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'The student could not be deleted.',
      )
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="students-page">
      <div className="students-toolbar">
        <div>
          <h2>Student directory</h2>
          <p>Manage student records and academic details.</p>
        </div>
        <button
          className="primary-button"
          type="button"
          onClick={() => setModal({ mode: 'create' })}
        >
          <Plus aria-hidden="true" />
          Add student
        </button>
      </div>

      {error && (
        <p className="students-alert" role="alert">
          {error}
        </p>
      )}

      <div className="students-table-card">
        {isLoading ? (
          <div className="students-state" role="status">
            Loading students…
          </div>
        ) : students.length === 0 ? (
          <div className="students-state">
            <span className="empty-icon">
              <UserRound aria-hidden="true" />
            </span>
            <h2>No students yet</h2>
            <p>Add the first student to begin building your directory.</p>
          </div>
        ) : (
          <div className="students-table-wrap">
            <table className="students-table">
              <thead>
                <tr>
                  <th scope="col">Student</th>
                  <th scope="col">Town</th>
                  <th scope="col">Batch</th>
                  <th scope="col">Discipline</th>
                  <th scope="col">
                    <span className="visually-hidden">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <strong>
                        {student.firstname} {student.lastname}
                      </strong>
                    </td>
                    <td>{student.town}</td>
                    <td>{student.batch}</td>
                    <td>{student.discipline}</td>
                    <td>
                      <div className="student-row-actions">
                        <button
                          className="row-action"
                          type="button"
                          onClick={() => setModal({ mode: 'edit', student })}
                          aria-label={`Edit ${student.firstname} ${student.lastname}`}
                        >
                          <Pencil aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          className="row-action danger"
                          type="button"
                          onClick={() => void deleteStudent(student)}
                          aria-label={`Delete ${student.firstname} ${student.lastname}`}
                          disabled={deletingId === student.id}
                        >
                          <Trash2 aria-hidden="true" />
                          {deletingId === student.id ? 'Deleting…' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <StudentFormDialog
          key={modal.mode === 'edit' ? String(modal.student.id) : 'create'}
          student={modal.mode === 'edit' ? modal.student : undefined}
          options={options}
          onClose={() => setModal(null)}
          onSave={saveStudent}
        />
      )}
    </div>
  )
}
