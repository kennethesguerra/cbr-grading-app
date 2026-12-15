export type User = {
  id: string
  email: string
  displayName: string
  initials: string
}

export type Session = {
  user: User
  expiresAt: number
}

export type SignInCredentials = {
  email: string
  password: string
}

export interface AuthClient {
  getSession(): Promise<Session | null>
  signIn(credentials: SignInCredentials): Promise<Session>
  signOut(): Promise<void>
  onAuthStateChange(listener: (session: Session | null) => void): () => void
}
