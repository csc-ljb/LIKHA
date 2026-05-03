import Link from 'next/link';

export default function AdminDashboardPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Admin Dashboard</h2>
        <Link href="/dashboard" className="btn" style={{ border: '1px solid var(--border)', textDecoration: 'none', color: 'var(--foreground)' }}>
            Back to HR Dashboard
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        
        <div className="card">
          <h3 className="mb-4">Plantilla Management</h3>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Manage vacant and filled positions, update item numbers, and track salary grades.</p>
          <button className="btn btn-primary" style={{ width: '100%' }}>Manage Plantilla</button>
        </div>

        <div className="card">
          <h3 className="mb-4">Checklist Rules</h3>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Configure required documents based on appointment types (Original, Promotion, etc.).</p>
          <button className="btn btn-primary" style={{ width: '100%' }}>Manage Checklists</button>
        </div>

        <div className="card">
          <h3 className="mb-4">Qualification Standards</h3>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Define minimum education, experience, training, and eligibility for positions.</p>
          <button className="btn btn-primary" style={{ width: '100%' }}>Manage Standards</button>
        </div>

        <div className="card">
          <h3 className="mb-4">Policy Rules</h3>
          <p className="text-muted mb-4" style={{ fontSize: '0.875rem' }}>Set conditional rules for special cases like election bans, demotions, and temp appointments.</p>
          <button className="btn btn-primary" style={{ width: '100%' }}>Manage Policies</button>
        </div>

      </div>
    </div>
  );
}
