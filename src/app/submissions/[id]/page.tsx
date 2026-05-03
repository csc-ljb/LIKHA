import Link from 'next/link';

export default function ValidationReportPage({ params }: { params: { id: string } }) {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>CSC Validation Report</h2>
        <Link href="/dashboard" className="btn" style={{ border: '1px solid var(--border)', textDecoration: 'none', color: 'var(--foreground)' }}>
            Back to Dashboard
        </Link>
      </div>

      <div className="card mb-4">
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
          <div>
            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Applicant</p>
            <p style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>Maria Santos</p>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Position</p>
            <p style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>Administrative Officer IV</p>
          </div>
          <div>
            <p className="text-muted" style={{ fontSize: '0.875rem' }}>Status</p>
            <span className="status-badge status-compliance" style={{ fontSize: '1rem' }}>FOR COMPLIANCE</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          
          <div>
            <h4 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>📋</span> Plantilla Validation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li style={{ color: 'var(--success)' }}>✔ Item exists in agency</li>
              <li style={{ color: 'var(--success)' }}>✔ Item is currently vacant</li>
            </ul>

            <h4 className="mt-4 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>📄</span> Checklist Validation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li style={{ color: 'var(--success)' }}>✔ Personal Data Sheet</li>
              <li style={{ color: 'var(--success)' }}>✔ Appointment Form</li>
              <li style={{ color: 'var(--danger)' }}>✘ Transcript of Records (Missing)</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>🎓</span> Qualification Standards
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li style={{ color: 'var(--success)' }}>✔ Education (Bachelor's Degree)</li>
              <li style={{ color: 'var(--danger)' }}>✘ Experience (Requires 2 years, Applicant has 1 year)</li>
              <li style={{ color: 'var(--success)' }}>✔ Training (8 hours relevant)</li>
              <li style={{ color: 'var(--success)' }}>✔ Eligibility (CS Professional)</li>
            </ul>

            <h4 className="mt-4 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>⚖️</span> Policy Rules
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li style={{ color: 'var(--success)' }}>✔ No election ban violation</li>
              <li style={{ color: 'var(--success)' }}>✔ Demotion requirements cleared</li>
            </ul>
          </div>

        </div>

      </div>

      <div className="card" style={{ backgroundColor: 'rgba(59, 130, 246, 0.05)', borderColor: 'rgba(59, 130, 246, 0.2)' }}>
        <h4 className="mb-4" style={{ color: 'var(--primary)' }}>🤖 AI Assistant Explanation</h4>
        <p><strong>Why is this appointment marked for compliance?</strong></p>
        <p className="mt-4">
          Based on the CSC Qualification Standards for Administrative Officer IV, the position requires <strong>2 years of relevant experience</strong>. The applicant's submitted PDS indicates only 1 year of experience. Additionally, the <strong>Transcript of Records</strong> is missing from the submitted checklist of documents.
        </p>
      </div>

    </div>
  );
}
