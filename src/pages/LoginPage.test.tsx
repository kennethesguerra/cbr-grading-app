import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Session, SignInCredentials } from '../auth/AuthClient'
import { useAuth } from '../auth/AuthContext'
import { ThemeProvider } from '../theme/ThemeContext'
import { LoginPage } from './LoginPage'

vi.mock('../auth/AuthContext', () => ({
  useAuth: vi.fn(),
}))

const session: Session = {
  user: {
    id: 'professor-1',
    email: 'professor@university.edu',
    displayName: 'Ada Professor',
    initials: 'AP',
  },
  expiresAt: Date.now() + 60_000,
}

const signIn = vi.fn<(credentials: SignInCredentials) => Promise<void>>()
const signOut = vi.fn<() => Promise<void>>()

function renderLoginPage(
  initialEntries: ComponentProps<typeof MemoryRouter>['initialEntries'] = [
    '/login',
  ],
) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ThemeProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<h1>Dashboard destination</h1>} />
          <Route path="/rating" element={<h1>Rating destination</h1>} />
        </Routes>
      </ThemeProvider>
    </MemoryRouter>,
  )
}

describe('LoginPage', () => {
  beforeEach(() => {
    signIn.mockReset()
    signOut.mockReset()
    vi.mocked(useAuth).mockReturnValue({
      session: null,
      isLoading: false,
      signIn,
      signOut,
    })
  })

  it('renders an accessible sign-in form', () => {
    renderLoginPage()

    expect(
      screen.getByRole('heading', { name: 'Sign in to Marka' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toHaveAttribute(
      'type',
      'email',
    )
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled()
  })

  it('signs in and returns to the originally requested page', async () => {
    const user = userEvent.setup()
    renderLoginPage([
      { pathname: '/login', state: { from: '/rating' } },
    ])

    await user.type(
      screen.getByLabelText('Email address'),
      'professor@university.edu',
    )
    await user.type(screen.getByLabelText('Password'), 'correct-password')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(signIn).toHaveBeenCalledWith({
      email: 'professor@university.edu',
      password: 'correct-password',
    })
    expect(
      await screen.findByRole('heading', { name: 'Rating destination' }),
    ).toBeInTheDocument()
  })

  it('shows an authentication error and lets the user retry', async () => {
    signIn.mockRejectedValueOnce(new Error('Invalid login credentials'))
    const user = userEvent.setup()
    renderLoginPage()

    await user.type(
      screen.getByLabelText('Email address'),
      'professor@university.edu',
    )
    await user.type(screen.getByLabelText('Password'), 'wrong-password')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Invalid login credentials',
    )
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeEnabled()
  })

  it('shows the loading screen while the session is being restored', () => {
    vi.mocked(useAuth).mockReturnValue({
      session: null,
      isLoading: true,
      signIn,
      signOut,
    })

    renderLoginPage()

    expect(screen.getByRole('status')).toHaveTextContent('Loading Marka…')
    expect(
      screen.queryByRole('heading', { name: 'Sign in to Marka' }),
    ).not.toBeInTheDocument()
  })

  it('redirects an authenticated user to the dashboard', async () => {
    vi.mocked(useAuth).mockReturnValue({
      session,
      isLoading: false,
      signIn,
      signOut,
    })

    renderLoginPage()

    expect(
      await screen.findByRole('heading', { name: 'Dashboard destination' }),
    ).toBeInTheDocument()
  })
})
