import React from 'react';

const BLUE = '#2C36F1';

const GlobeIcon: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="48" height="48" stroke="white" strokeWidth="1.5" fill="none" />
    <circle cx="32" cy="32" r="14" stroke="white" strokeWidth="1.2" fill="none" />
    <ellipse cx="32" cy="32" rx="22" ry="14" stroke="white" strokeWidth="1" fill="none" />
    <line x1="32" y1="8" x2="32" y2="56" stroke="white" strokeWidth="1" />
    <line x1="10" y1="32" x2="54" y2="32" stroke="white" strokeWidth="1" />
    <line x1="18" y1="20" x2="46" y2="44" stroke="white" strokeWidth="0.8" opacity="0.8" />
    <line x1="18" y1="44" x2="46" y2="20" stroke="white" strokeWidth="0.8" opacity="0.8" />
  </svg>
);

const SocialIcons: React.FC = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    {['instagram', 'twitter', 'facebook'].map((_, i) => (
      <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="4" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="18" cy="6" r="1.5" fill={BLUE} />
      </svg>
    ))}
  </div>
);

const LabFormInvoiceTemplate: React.FC<{
  clientName?: string;
  address?: string;
  date?: string;
  invoiceNumber?: string;
  products?: { name: string; price: string }[];
  note?: string;
  total?: string;
}> = ({
  clientName = 'Mr. John Smith',
  address = 'Address Line · Country',
  date,
  invoiceNumber = '12345678910',
  products = [
    { name: 'Product 1234567', price: '$80' },
    { name: 'Product 1234567', price: '$120' },
    { name: 'Product 1234567', price: '$100' },
    { name: 'Product 1234567', price: '$50' },
    { name: 'Product 1234567', price: '$50' },
  ],
  note = 'Lorem ipsum dolor sit amet magna.',
  total = '$400',
}) => {
  const displayDate = date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' });

  return (
    <div
      style={{
        fontFamily: "'VT323', 'Courier New', monospace",
        width: 595,
        minHeight: 842,
        backgroundColor: '#fff',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: BLUE,
          color: 'white',
          padding: '24px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <div>
          <div style={{ fontSize: 18, fontWeight: 400, letterSpacing: 1 }}>VetSure</div>
          <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: 2, marginTop: -4 }}>Lab</div>
          <div style={{ fontSize: 14, opacity: 0.9, marginTop: 12, lineHeight: 1.6 }}>
            <div>VETERINARY DIAGNOSTIC</div>
            <div>SERVICES</div>
            <div>PATHOLOGY & LAB</div>
          </div>
        </div>
        <GlobeIcon size={80} />
      </div>

      {/* Body */}
      <div style={{ padding: '28px 32px' }}>
        {/* Client & Invoice */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: BLUE }}>{clientName}</div>
            <div style={{ fontSize: 14, color: '#444', marginTop: 4 }}>{address}</div>
            <div style={{ fontSize: 14, color: '#444', marginTop: 2 }}>Date: {displayDate}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: BLUE }}>Invoice</div>
            <div style={{ fontSize: 14, color: '#444', marginTop: 4 }}>Invoice Number:</div>
            <div style={{ fontSize: 14, color: '#333', marginTop: 2 }}>{invoiceNumber}</div>
          </div>
        </div>

        {/* Dashed line */}
        <div
          style={{
            borderBottom: `2px dashed ${BLUE}`,
            marginBottom: 16,
            opacity: 0.7,
          }}
        />

        {/* Product header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: BLUE }}>Product Description:</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: BLUE }}>Price List</div>
        </div>

        {/* Product rows */}
        {products.map((p, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '8px 0',
              borderBottom: `1px dashed ${BLUE}`,
              borderBottomWidth: 1,
              opacity: 0.85,
            }}
          >
            <span style={{ fontSize: 15, color: '#333' }}>{p.name}</span>
            <span style={{ fontSize: 15, color: '#333' }}>{p.price}</span>
          </div>
        ))}

        {/* Note & Total */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 20 }}>
          <div style={{ fontSize: 14, color: '#555', maxWidth: 280 }}>{note}</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: BLUE }}>Total {total}</div>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: 48,
          padding: '20px 32px 12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#fff',
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, color: BLUE }}>VetSure Lab</div>
        <SocialIcons />
      </div>

      {/* Bottom blue strip */}
      <div
        style={{
          height: 6,
          backgroundColor: BLUE,
        }}
      />
    </div>
  );
};

export default LabFormInvoiceTemplate;
