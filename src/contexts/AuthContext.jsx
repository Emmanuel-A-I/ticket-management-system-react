import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('ticketUser')
    const savedToken = localStorage.getItem('ticketToken')
    
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    // Mock authentication - in real app, this would call an API
    const mockUsers = [
      { id: 1, email: 'admin@example.com', password: 'admin123', name: 'Admin User' },
      { id: 2, email: 'user@example.com', password: 'user123', name: 'Regular User' }
    ]

    const foundUser = mockUsers.find(u => u.email === email && u.password === password)
    
    if (foundUser) {
      const userData = { id: foundUser.id, email: foundUser.email, name: foundUser.name }
      const token = 'mock-jwt-token-' + Date.now()
      
      setUser(userData)
      localStorage.setItem('ticketUser', JSON.stringify(userData))
      localStorage.setItem('ticketToken', token)
      return { success: true, user: userData }
    } else {
      return { success: false, error: 'Invalid email or password' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('ticketUser')
    localStorage.removeItem('ticketToken')
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}