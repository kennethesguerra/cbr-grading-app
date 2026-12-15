/* oxlint-disable react/only-export-components -- provider and typed hook form one API */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Session, SignInCredentials } from './AuthClient'
import { supabaseAuthClient as authClient } from './SupabaseAuthClient'

type AuthContextValue = {
  session: Session | null
  isLoading: boolean
  signIn(credentials: SignInCredentials): Promise<void>
  signOut(): Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true

    const unsubscribe = authClient.onAuthStateChange((nextSession) => {
      if (!active) return
      setSession(nextSession)
      setIsLoading(false)
    })

    void authClient
      .getSession()
      .then((nextSession) => {
        if (active) setSession(nextSession)
      })
      .catch((error: unknown) => {
        console.error('Unable to restore the authentication session.', error)
        if (active) setSession(null)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (credentials: SignInCredentials) => {
    setSession(await authClient.signIn(credentials))
  }, [])

  const signOut = useCallback(async () => {
    await authClient.signOut()
    setSession(null)
  }, [])

  const value = useMemo(
    () => ({ session, isLoading, signIn, signOut }),
    [isLoading, session, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
