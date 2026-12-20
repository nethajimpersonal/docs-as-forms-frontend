import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { login as loginAPI } from '../services/apiService';
import { useAuth } from '../context/AuthContext';
import { MASTER_LOGO_WATERMARK_SRC } from './MasterLogo';
import './Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const response = await loginAPI({ username, password });
      const { access_token, user } = response.data;

      login(access_token, user);
      toast.success('Login successful!');
      navigate('/list');
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Login failed. Please try again.';
      toast.error(errorMessage);
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const courtBgSrc = `${process.env.PUBLIC_URL || ''}/court-bg.jpg`;

  return (
    <div className="login-page">
      <div
        className="login-page-backdrop"
        aria-hidden="true"
        style={{ backgroundImage: `url(${courtBgSrc})` }}
      />
      <div className="login-wrapper">
        <div className="login-card">
          <img
            className="login-brand-logo"
            src={MASTER_LOGO_WATERMARK_SRC}
            alt="Ashwanth Law Associates"
          />
          <div className="login-title">Welcome!</div>
          <div className="login-subtitle">Sign In to Get Started</div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <span className="icon">👤</span>
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                disabled={loading}
                required
              />
            </div>

            <div className="input-group">
              <span className="icon">🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                disabled={loading}
                required
              />
            </div>

            <button type="submit" className="login-button" disabled={loading}>
              {loading ? 'Logging in…' : 'Login'}
            </button>
          </form>

          <div className="forgot-password">
            <a href="#">Forgot Password</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;