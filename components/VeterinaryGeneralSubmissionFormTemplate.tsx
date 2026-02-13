import React from 'react';
import { LAB_INFO } from '../config/applicationConfig';

const BLUE = '#1a3f71';
const GOLD = '#d5af34';
const GRAY = '#64748b';
const LIGHT = '#f8fafc';

const FieldRow: React.FC<{ label: string; width?: string }> = ({ label, width = '50%' }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', marginBottom: 4 }}>
    <span style={{ fontSize: 11, color: GRAY, minWidth: 140 }}>{label}</span>
    <span style={{ flex: 1, borderBottom: `1px solid #cbd5e1`, marginLeft: 8, minHeight: 18 }} />
  </div>
);

const FieldBlock: React.FC<{ label: string; lines?: number }> = ({ label, lines = 3 }) => (
  <div style={{ marginBottom: 12 }}>
    <div style={{ fontSize: 10, fontWeight: 600, color: BLUE, marginBottom: 4, textTransform: 'uppercase' }}>{label}</div>
    <div style={{ border: '1px solid #cbd5e1', borderRadius: 4, minHeight: lines * 20, padding: 6, backgroundColor: LIGHT }} />
  </div>
);

const VeterinaryGeneralSubmissionFormTemplate: React.FC = () => (
  <div
    style={{
      fontFamily: "'Inter', -apple-system, sans-serif",
      width: '100%',
      minWidth: 794,
      minHeight: 842,
      backgroundColor: '#fff',
      padding: 0,
      color: BLUE,
      boxSizing: 'border-box',
    }}
  >
    {/* Header */}
    <div
      style={{
        backgroundColor: BLUE,
        color: '#fff',
        padding: '20px 28px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <div style={{ fontSize: 24, fontWeight: 700 }}>
          VetSure<span style={{ color: GOLD }}> Lab</span>
        </div>
        <div style={{ fontSize: 11, opacity: 0.9, marginTop: 4 }}>{LAB_INFO.tagline}</div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
        General Submission Form
      </div>
    </div>

    {/* Form body */}
    <div style={{ padding: '24px 28px', width: '100%', boxSizing: 'border-box' }}>
      <p style={{ fontSize: 10, color: GRAY, marginBottom: 16 }}>
        Complete this form when submitting samples for routine pathology. Attach one form per submission. For cytology or histology-specific submissions, use the appropriate specialty form.
      </p>

      {/* Practice & Veterinarian */}
      <div style={{ marginBottom: 20, padding: 12, backgroundColor: LIGHT, borderRadius: 6, border: '1px solid #e2e8f0', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: BLUE, marginBottom: 10, borderBottom: `2px solid ${GOLD}`, paddingBottom: 4, width: '100%' }}>
          Practice & Veterinarian
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 24px', width: '100%' }}>
          <div style={{ flex: '1 1 45%', minWidth: 200 }}>
            <FieldRow label="Practice / Clinic name" />
            <FieldRow label="Address" />
            <FieldRow label="City" />
            <FieldRow label="Tel" />
            <FieldRow label="Email" />
          </div>
          <div style={{ flex: '1 1 45%', minWidth: 180 }}>
            <FieldRow label="Veterinarian (name)" />
            <FieldRow label="Date of submission" />
          </div>
        </div>
      </div>

      {/* Owner & Patient */}
      <div style={{ marginBottom: 20, padding: 12, backgroundColor: LIGHT, borderRadius: 6, border: '1px solid #e2e8f0', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: BLUE, marginBottom: 10, borderBottom: `2px solid ${GOLD}`, paddingBottom: 4, width: '100%' }}>
          Owner & Patient
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 24px', width: '100%' }}>
          <div style={{ flex: '1 1 45%', minWidth: 200 }}>
            <FieldRow label="Owner name" />
            <FieldRow label="Tel / Email" />
            <FieldRow label="Address" />
          </div>
          <div style={{ flex: '1 1 45%', minWidth: 200 }}>
            <FieldRow label="Animal ID / Name" />
            <FieldRow label="Species" />
            <FieldRow label="Breed" />
            <FieldRow label="Age" />
            <FieldRow label="Sex" />
          </div>
        </div>
      </div>

      {/* Sample details */}
      <div style={{ marginBottom: 20, padding: 12, backgroundColor: LIGHT, borderRadius: 6, border: '1px solid #e2e8f0', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: BLUE, marginBottom: 10, borderBottom: `2px solid ${GOLD}`, paddingBottom: 4, width: '100%' }}>
          Sample Details
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 24px', width: '100%' }}>
          <div style={{ flex: '1 1 45%', minWidth: 200 }}>
            <FieldRow label="Sample type(s)" />
            <FieldRow label="Date collected" />
            <FieldRow label="Site / Organ" />
          </div>
          <div style={{ flex: '1 1 45%', minWidth: 200 }}>
            <FieldRow label="Fixation (if applicable)" />
            <FieldRow label="Special handling" />
          </div>
        </div>
      </div>

      {/* Tests requested */}
      <div style={{ marginBottom: 20, padding: 12, backgroundColor: LIGHT, borderRadius: 6, border: '1px solid #e2e8f0', width: '100%', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: BLUE, marginBottom: 10, borderBottom: `2px solid ${GOLD}`, paddingBottom: 4 }}>
          Tests Requested
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {['CBC', 'Biochemistry', 'Cytology', 'Histology', 'Microbiology', 'Other (specify)'].map((t) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11 }}>
              <span style={{ width: 14, height: 14, border: `2px solid ${BLUE}`, borderRadius: 2, flexShrink: 0 }} />
              {t}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 8 }}>
          <FieldRow label="Other tests / notes" />
        </div>
      </div>

      {/* Clinical history */}
      <FieldBlock label="Clinical history / Reason for submission" lines={4} />

      {/* Lab contact */}
      <div style={{ marginTop: 24, padding: 12, border: `1px solid #e2e8f0`, borderRadius: 6, fontSize: 10, color: GRAY, width: '100%', boxSizing: 'border-box' }}>
        <strong style={{ color: BLUE }}>VetSure Lab</strong> · {LAB_INFO.address}, {LAB_INFO.city}, {LAB_INFO.country} · 
        Tel: {LAB_INFO.phone} · Email: {LAB_INFO.email} · {LAB_INFO.website}
      </div>
    </div>

    {/* Footer strip */}
    <div style={{ height: 6, backgroundColor: BLUE, marginTop: 24, width: '100%' }} />
  </div>
);

export default VeterinaryGeneralSubmissionFormTemplate;
