import type {
  Session as SupabaseSession,
  User as SupabaseUser,
} from '@supabase/supabase-js'
import type {
  AuthClient,
  Session,
  SignInCredentials,
  User,
} from './AuthClient'
import {
  getSupabaseClient,
  hasSupabaseConfiguration,
} from './supabaseClient'

function getDisplayName(user: SupabaseUser): string {
  const metadata = user.user_metadata as Record<string, unknown>
  const metadataName =
    metadata.display_name ?? metadata.full_name ?? metadata.name

  if (typeof metadataName === 'string' && metadataName.trim()) {
    return metadataName.trim()
  }

  const emailName = user.email?.split('@')[0]
  if (!emailName) return 'Professor'

  return (
    emailName
      .split(/[._-]/)
      .filter(Boolean)
      .map((part) => `${part[0]?.toUpperCase() ?? ''}${part.slice(1)}`)
      .join(' ') || 'Professor'
  )
}

function getInitials(displayName: string): string {
  return (
    displayName
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'P'
  )
}

function toUser(user: SupabaseUser): User {
  const displayName = getDisplayName(user)

  return {
    id: user.id,
    email: user.email ?? '',
    displayName,
    initials: getInitials(displayName),
  }
}

function toSession(session: SupabaseSession): Session {
  return {
    user: toUser(session.user),
    expiresAt: session.expires_at ? session.expires_at * 1000 : 0,
  }
}

export const supabaseAuthClient: AuthClient = {
  async getSession() {
    if (!hasSupabaseConfiguration()) return null

    const { data, error } = await getSupabaseClient().auth.getSession()
    if (error) throw new Error(error.message)

    return data.session ? toSession(data.session) : null
  },

  async signIn({ email, password }: SignInCredentials) {
    const { data, error } = await getSupabaseClient().auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    })

    if (error) throw new Error(error.message)
    if (!data.session) throw new Error('Supabase did not return a session.')

    return toSession(data.session)
  },

  async signOut() {
    const { error } = await getSupabaseClient().auth.signOut()
    if (error) throw new Error(error.message)
  },

  onAuthStateChange(listener) {
    if (!hasSupabaseConfiguration()) return () => undefined

    const {
      data: { subscription },
    } = getSupabaseClient().auth.onAuthStateChange((_event, session) => {
      listener(session ? toSession(session) : null)
    })

    return () => subscription.unsubscribe()
  },
}
