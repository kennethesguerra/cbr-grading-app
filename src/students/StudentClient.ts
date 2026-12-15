export type StudentId = string | number

export type Student = {
  id: StudentId
  firstname: string
  lastname: string
  town: string
  batch: string
  discipline: string
}

export type StudentInput = Omit<Student, 'id'>

export interface StudentClient {
  list(): Promise<Student[]>
  create(input: StudentInput): Promise<Student>
  update(id: StudentId, input: StudentInput): Promise<Student>
  remove(id: StudentId): Promise<void>
}
