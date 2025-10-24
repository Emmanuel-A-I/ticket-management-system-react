import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  
  const { login, user } = useAuth()
  const navigate = useNavigate()

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard')
    }
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = login(email, password)
    
    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.error)
    }
    
    setLoading(false)
  }

  const fillDemoCredentials = (type) => {
    if (type === 'admin') {
      setEmail('admin@example.com')
      setPassword('admin123')
    } else {
      setEmail('user@example.com')
      setPassword('user123')
    }
  }

  return (
    <div className="hero-wave">
      <div className="container">
        <div className="login-container">
          <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: 'white' }}>
            Ticket Management System
          </h1>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email" className="form-label" style={{ color: 'white' }}>
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-required="true"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label" style={{ color: 'white' }}>
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                aria-required="true"
                placeholder="Enter your password"
              />
            </div>

            {error && (
              <div style={{ 
                color: '#fecaca', 
                backgroundColor: '#7f1d1d', 
                padding: '0.75rem', 
                borderRadius: '4px',
                marginBottom: '1rem',
                border: '1px solid #fecaca'
              }}>
                {error}
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', marginBottom: '1rem' }}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

            <div style={{ borderTop: '1px solid white', paddingTop: '1rem' }}>
              <p style={{ color: 'white', marginBottom: '0.5rem' }}>Demo Accounts:</p>
              <button 
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%', marginBottom: '0.5rem' }}
                onClick={() => fillDemoCredentials('admin')}
              >
                Use Admin Account
              </button>
              <button 
                type="button"
                className="btn btn-secondary"
                style={{ width: '100%' }}
                onClick={() => fillDemoCredentials('user')}
              >
                Use Regular User Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login