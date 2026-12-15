import { getSupabaseClient } from '../../auth/supabaseClient'
import type {
  Student,
  StudentClient,
  StudentId,
  StudentInput,
} from './StudentClient'

const STUDENT_COLUMNS = 'id, firstname, lastname, town, batch, discipline'

function messageFrom(error: { message: string } | null): string {
  return error?.message ?? 'The student request could not be completed.'
}

export const supabaseStudentClient: StudentClient = {
  async list() {
    const { data, error } = await getSupabaseClient()
      .from('students')
      .select(STUDENT_COLUMNS)
      .order('lastname')
      .order('firstname')

    if (error) throw new Error(messageFrom(error))
    return data as Student[]
  },

  async create(input: StudentInput) {
    const { data, error } = await getSupabaseClient()
      .from('students')
      .insert(input)
      .select(STUDENT_COLUMNS)
      .single()

    if (error) throw new Error(messageFrom(error))
    return data as Student
  },

  async update(id: StudentId, input: StudentInput) {
    const { data, error } = await getSupabaseClient()
      .from('students')
      .update(input)
      .eq('id', id)
      .select(STUDENT_COLUMNS)
      .single()

    if (error) throw new Error(messageFrom(error))
    return data as Student
  },

  async remove(id: StudentId) {
    const { error } = await getSupabaseClient()
      .from('students')
      .delete()
      .eq('id', id)

    if (error) throw new Error(messageFrom(error))
  },
}
