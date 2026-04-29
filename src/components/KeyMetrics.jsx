const metrics = [
  { number: '$2M–$5M', label: 'Enterprise Value Acquisition Range' },
  { number: '3–5 Yrs', label: 'Operational Hold Strategy' },
  { number: '20–40 Yrs', label: 'Typical Seller Ownership Tenure' },
  { number: 'USA', label: 'Headquarters & Primary Market' },
  { number: 'Service', label: 'Target Industry Vertical 1' },
  { number: 'Light Mfg', label: 'Target Industry Vertical 2' },
  { number: 'Franchise', label: 'Target Industry Vertical 3' },
  { number: '<45 Days', label: 'Typical Diligence-to-LOI Timeline' },
  { number: '100%', label: 'Acquisitions from Owner-Operators' },
  { number: '0', label: 'Absentee Ownerships — We Operate' },
  { number: '1', label: 'Core Mandate: Extend, Not Extract' },
  { number: 'Long-Term', label: 'Capital Deployment Horizon' },
]

export default function KeyMetrics() {
  return (
    <>
      <style>{`
        .km-section {
          padding: 20px 20px 40px;
          font-family: 'Inter', sans-serif;
          background: #fff;
        }
        .km-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .km-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #000;
        }
        .km-subtitle {
          font-size: 22px;
          opacity: 0.8;
          margin-bottom: 40px;
          color: #000;
        }
        .km-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 50px 20px;
          margin-bottom: 30px;
        }
        .km-item { text-align: left; }
        .km-number {
          font-size: 42px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #000;
        }
        .km-label {
          font-size: 16px;
          opacity: 0.7;
          line-height: 1.4;
          color: #000;
        }
        .km-disclaimer {
          font-size: 12px;
          opacity: 0.5;
          margin-top: 30px;
          color: #000;
        }
        @media (max-width: 900px) {
          .km-grid { grid-template-columns: repeat(2, 1fr); gap: 30px 15px; }
          .km-title { font-size: 38px; }
        }
        @media (max-width: 600px) {
          .km-grid { grid-template-columns: 1fr; gap: 25px; }
        }
      `}</style>

      <section className="km-section">
        <div className="km-container">
          <h2 className="km-title">Acquisition Profile</h2>
          <p className="km-subtitle">How SV Capital operates — by the numbers</p>
          <div className="km-grid">
            {metrics.map((m, i) => (
              <div className="km-item" key={i}>
                <div className="km-number">{m.number}</div>
                <div className="km-label">{m.label}</div>
              </div>
            ))}
          </div>
          <p className="km-disclaimer">
            SV Capital targets established, cash-flowing businesses. All figures reflect our current acquisition mandate and may evolve as we grow.
          </p>
        </div>
      </section>
    </>
  )
}
