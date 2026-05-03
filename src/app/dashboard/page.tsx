import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>HR Dashboard</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/admin" className="btn" style={{ border: '1px solid var(--border)', textDecoration: 'none', color: 'var(--foreground)' }}>
                Admin Panel
            </Link>
            <Link href="/submissions/new" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                + New Submission
            </Link>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4">Recent Appointments</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '0.75rem 0' }}>Applicant Name</th>
              <th style={{ padding: '0.75rem 0' }}>Position</th>
              <th style={{ padding: '0.75rem 0' }}>Date Submitted</th>
              <th style={{ padding: '0.75rem 0' }}>Status</th>
              <th style={{ padding: '0.75rem 0' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '1rem 0' }}>Maria Santos</td>
              <td style={{ padding: '1rem 0' }}>Administrative Officer IV</td>
              <td style={{ padding: '1rem 0' }}>Oct 24, 2026</td>
              <td style={{ padding: '1rem 0' }}>
                <span className="status-badge status-compliance">For Compliance</span>
              </td>
              <td style={{ padding: '1rem 0' }}>
                <Link href="/submissions/123" style={{ color: 'var(--primary)', textDecoration: 'none' }}>View Report</Link>
              </td>
            </tr>
            <tr style={{ borderTop: '1px solid var(--border)' }}>
              <td style={{ padding: '1rem 0' }}>Juan Dela Cruz</td>
              <td style={{ padding: '1rem 0' }}>Information Technology Officer I</td>
              <td style={{ padding: '1rem 0' }}>Oct 23, 2026</td>
              <td style={{ padding: '1rem 0' }}>
                <span className="status-badge status-valid">Valid</span>
              </td>
              <td style={{ padding: '1rem 0' }}>
                <Link href="/submissions/124" style={{ color: 'var(--primary)', textDecoration: 'none' }}>View Report</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
