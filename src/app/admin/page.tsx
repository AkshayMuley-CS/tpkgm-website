'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('admin_auth_token', data.token);
        router.push('/admin/dashboard');
      } else {
        setError(data.message || 'Invalid password');
      }
    } catch (err) {
      setError('A network error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginWrapper}>
      <form className={styles.loginBox} onSubmit={handleLogin}>
        <div className={styles.logoCircle}>🔒</div>
        <h1 className={styles.loginTitle}>Admin Access</h1>
        <p className={styles.loginDesc}>Secure portal for Content & Image Management</p>

        <div className={styles.formGroup}>
          <input 
            type="password" 
            placeholder="Enter secure password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={styles.inputField}
          />
        </div>

        {error && <div className="text-error" style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>{error}</div>}

        <button type="submit" className={`btn-primary ${styles.loginBtn}`} disabled={loading}>
          {loading ? 'Authenticating...' : 'Login to Dashboard'}
        </button>
      </form>
    </div>
  );
}
