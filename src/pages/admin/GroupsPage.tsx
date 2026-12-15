import { useEffect, useRef, useState } from 'react'
import {
  Pencil,
  Plus,
  Search,
  Trash2,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'

type Group = {
  id: number
  name: string
  members: string[]
}

type ModalState =
  | { mode: 'create' }
  | { mode: 'edit'; group: Group }
  | null

const sampleGroups: Group[] = [
  {
    id: 1,
    name: 'Occupational Therapy — Group A',
    members: ['Amelia Santos', 'Daniel Reyes', 'Sofia Cruz'],
  },
  {
    id: 2,
    name: 'Physical Therapy — Group B',
    members: ['Liam Garcia', 'Mia Mendoza'],
  },
  {
    id: 3,
    name: 'Speech Pathology — Group C',
    members: ['Lucas Flores', 'Isabella Ramos', 'Noah Bautista', 'Emma Lim'],
  },
]

const newGroupMembers = ['Amelia Santos', 'Daniel Reyes']

function GroupFormDialog({
  group,
  onClose,
}: {
  group?: Group
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const members = group?.members ?? newGroupMembers

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      className="group-dialog"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className="group-dialog-heading">
        <div>
          <span className="eyebrow">{group ? 'Edit group' : 'New group'}</span>
          <h2>{group ? 'Update group' : 'Add group'}</h2>
          <p>Name the group and choose the students who belong to it.</p>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={onClose}
          aria-label="Close group form"
        >
          <X aria-hidden="true" />
        </button>
      </div>

      <form>
        <div className="group-field">
          <label htmlFor="group-name">Name</label>
          <input
            id="group-name"
            name="name"
            defaultValue={group?.name}
            placeholder="Enter a group name"
            autoFocus
          />
        </div>

        <div className="group-members-section">
          <div className="group-section-heading">
            <div>
              <h3>Add members</h3>
              <p>Search the student directory by name.</p>
            </div>
          </div>

          <div className="group-search">
            <Search aria-hidden="true" />
            <label className="visually-hidden" htmlFor="student-search">
              Search students by name
            </label>
            <input
              id="student-search"
              type="search"
              placeholder="Search students by name"
              autoComplete="off"
            />
          </div>

          <div className="group-selected-members">
            <div className="group-members-label">
              <span>Current and added members</span>
              <span>{members.length} selected</span>
            </div>
            <div className="group-member-list">
              {members.map((member) => (
                <div className="group-member-card" key={member}>
                  <span className="group-member-avatar" aria-hidden="true">
                    <UserRound />
                  </span>
                  <span>{member}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${member} from group`}
                    title={`Remove ${member}`}
                  >
                    <X aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="group-dialog-actions">
          <button className="secondary-button" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button" type="button">
            {group ? 'Save changes' : 'Add group'}
          </button>
        </div>
      </form>
    </dialog>
  )
}

export function GroupsPage() {
  const [modal, setModal] = useState<ModalState>(null)

  return (
    <div className="groups-page">
      <div className="groups-toolbar">
        <div>
          <h2>Group directory</h2>
          <p>Organize students into groups for grading and assessment.</p>
        </div>
        <button
          className="primary-button"
          type="button"
          onClick={() => setModal({ mode: 'create' })}
        >
          <Plus aria-hidden="true" />
          Add group
        </button>
      </div>

      <div className="groups-table-card">
        <div className="groups-table-wrap">
          <table className="groups-table">
            <thead>
              <tr>
                <th scope="col">Group</th>
                <th scope="col">Members</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {sampleGroups.map((group) => (
                <tr key={group.id}>
                  <td>
                    <span className="group-name-cell">
                      <span className="group-table-icon" aria-hidden="true">
                        <UsersRound />
                      </span>
                      <strong>{group.name}</strong>
                    </span>
                  </td>
                  <td>
                    {group.members.length}{' '}
                    {group.members.length === 1 ? 'member' : 'members'}
                  </td>
                  <td>
                    <div className="group-row-actions">
                      <button
                        className="row-action"
                        type="button"
                        onClick={() => setModal({ mode: 'edit', group })}
                        aria-label={`Edit ${group.name}`}
                      >
                        <Pencil aria-hidden="true" />
                        Edit
                      </button>
                      <button
                        className="row-action danger"
                        type="button"
                        aria-label={`Delete ${group.name}`}
                      >
                        <Trash2 aria-hidden="true" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <GroupFormDialog
          key={modal.mode === 'edit' ? modal.group.id : 'create'}
          group={modal.mode === 'edit' ? modal.group : undefined}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
