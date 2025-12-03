import { useState, useContext, createContext } from 'react'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = (email, password) => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setUser({ id: 1, email, name: 'Dr. Admin' })
      localStorage.setItem('token', 'fake-token')
      setIsLoading(false)
    }, 1000)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('token')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
