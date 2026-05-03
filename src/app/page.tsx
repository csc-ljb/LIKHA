"use client";
import { useActionState } from 'react';
import { loginAction } from './actions';
import Link from 'next/link';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div className="flex-center" style={{ minHeight: '80vh' }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
        <div className="text-center mb-4">
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>LIKHA</h1>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>CSC Appointment Workflow</p>
        </div>
        
        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label className="label">Username</label>
            <input name="username" type="text" className="input-field" placeholder="e.g. hr_user" required />
          </div>
          <div>
            <label className="label">Password</label>
            <input name="password" type="password" className="input-field" placeholder="password123" required />
          </div>
          
          {state?.error && (
            <div style={{ color: 'var(--danger)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
              {state.error}
            </div>
          )}
          
          <button type="submit" disabled={isPending} className="btn btn-primary mt-4" style={{ width: '100%' }}>
            {isPending ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="text-muted mt-4 text-center" style={{ fontSize: '0.8rem' }}>
          <p>Demo Accounts:</p>
          <p>HR: <code>hr_user</code> / <code>password123</code></p>
          <p>Director: <code>director_user</code> / <code>password123</code></p>
        </div>
      </div>
    </div>
  );
}
