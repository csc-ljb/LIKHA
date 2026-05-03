"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewSubmissionPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call to Rule Engine
    setTimeout(() => {
      router.push('/submissions/123'); // Redirect to mock validation report
    }, 1500);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="mb-4">New Appointment Submission</h2>
      
      <div className="card">
        {step === 1 ? (
          <form onSubmit={handleNext}>
            <h3 className="mb-4">Step 1: Applicant & Position Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label className="label">Applicant Name</label>
                <input type="text" className="input-field" required placeholder="e.g. Maria Santos" />
              </div>
              <div>
                <label className="label">Appointment Type</label>
                <select className="input-field" required>
                  <option value="">Select type</option>
                  <option value="Original">Original</option>
                  <option value="Promotion">Promotion</option>
                  <option value="Transfer">Transfer</option>
                </select>
              </div>
              <div>
                <label className="label">Position Title</label>
                <input type="text" className="input-field" required placeholder="e.g. Administrative Officer IV" />
              </div>
              <div>
                <label className="label">Item Number (Plantilla)</label>
                <input type="text" className="input-field" required placeholder="e.g. OSEC-DECSB-ADOF4-1-2015" />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">Next: Upload Documents</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 className="mb-4">Step 2: Upload Documents</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label className="label">Personal Data Sheet (PDS)</label>
                <input type="file" className="input-field" required />
              </div>
              <div>
                <label className="label">Appointment Form</label>
                <input type="file" className="input-field" required />
              </div>
              <div>
                <label className="label">Certificate of Eligibility</label>
                <input type="file" className="input-field" required />
              </div>
              <div>
                <label className="label">Diploma / Transcript of Records</label>
                <input type="file" className="input-field" required />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button type="button" className="btn" onClick={() => setStep(1)} style={{ border: '1px solid var(--border)' }}>Back</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Processing via Rule Engine...' : 'Submit & Validate'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
