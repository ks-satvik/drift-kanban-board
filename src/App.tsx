import { useState } from 'react'
import AuthScreen from './components/AuthScreen'
import Workspace from './components/Workspace'
import type { User } from './types'

function App() {
  const [user, setUser] = useState<User | null>(() => {
    try { return JSON.parse(localStorage.getItem('drift-user') || 'null') } catch { return null }
  })
  const signIn = (nextUser: User) => { localStorage.setItem('drift-user', JSON.stringify(nextUser)); setUser(nextUser) }
  const signOut = () => { localStorage.removeItem('drift-user'); setUser(null) }
  return user ? <Workspace user={user} signOut={signOut} /> : <AuthScreen signIn={signIn} />
}

export default App

