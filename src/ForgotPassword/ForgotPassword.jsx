import { useState } from 'react'
import './ForgotPassword.css'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Please enter your email address')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email')
      return
    }

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      console.log('Password reset request for:', email)
      setLoading(false)
      setSubmitted(true)
    }, 1000)
  }

  const handleReset = () => {
    setEmail('')
    setSubmitted(false)
  }

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <div className="forgot-password-header">
          <h1>Reset Password</h1>
          <p>Enter your email to receive reset instructions</p>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="forgot-password-form">
            {error && <div className="error-message">{error}</div>}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <p>Check your email for password reset instructions</p>
            <p className="success-subtext">If you don't receive an email, please check your spam folder.</p>
            <button onClick={handleReset} className="submit-button">
              Try Another Email
            </button>
          </div>
        )}

        <div className="forgot-password-footer">
          <p>
            Remember your password? <a href="#login">Back to Login</a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword