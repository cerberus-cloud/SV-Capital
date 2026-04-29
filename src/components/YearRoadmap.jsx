const cards = [
  {
    phase: 'First Contact',
    tone: 'Warm & Direct',
    revenue: 'One Reason',
    milestones: [
      '01 Brief. No jargon.',
      '02 One clear reason we reached out specifically to them',
      '03 No pressure, no pitch deck',
    ],
  },
  {
    phase: 'First Meeting',
    tone: 'Curious & Listening',
    revenue: 'Their Story',
    milestones: [
      '01 Ask more than we talk',
      '02 Validate what they built',
      '03 Understand before we explain',
    ],
  },
  {
    phase: 'LOI & Diligence',
    tone: 'Specific & Transparent',
    revenue: 'Plain English',
    milestones: [
      '01 Professional and precise',
      '02 Plain English explanations for everything',
      '03 No surprises — ever',
    ],
  },
]

export default function YearRoadmap() {
  return (
    <>
      <style>{`
        .yr-section {
          padding: 60px 20px 80px;
          background: #000;
          font-family: 'Inter', sans-serif;
          color: #fff;
        }
        .yr-heading {
          max-width: 1400px;
          margin: 0 auto 50px;
        }
        .yr-heading h2 {
          font-size: 62px;
          font-weight: 700;
          color: #d6d6d6;
          margin-bottom: 10px;
        }
        .yr-heading p {
          font-size: 22px;
          opacity: 0.7;
          line-height: 1.45;
        }
        .yr-container {
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          gap: 35px;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .yr-card {
          background: #0f0f0f;
          padding: 40px 35px;
          border-radius: 22px;
          border: 1px solid rgba(255,255,255,0.05);
          flex: 1;
          min-width: 300px;
          position: relative;
        }
        .yr-year {
          display: inline-block;
          background: #1a1a1a;
          padding: 6px 16px;
          border-radius: 6px;
          font-size: 14px;
          opacity: 0.9;
        }
        .yr-margin {
          position: absolute;
          right: 35px;
          top: 40px;
          font-size: 16px;
          color: #ff5722;
          font-weight: 500;
          text-align: right;
          line-height: 1.4;
        }
        .yr-revenue {
          font-size: 48px;
          font-weight: 600;
          margin-top: 35px;
          color: #fff;
        }
        .yr-revenue-sub {
          font-size: 18px;
          opacity: 0.7;
          margin-top: 4px;
          color: #fff;
        }
        .yr-milestone-title {
          margin-top: 40px;
          font-size: 18px;
          color: #ff5722;
          font-weight: 500;
        }
        .yr-list {
          margin-top: 18px;
          font-size: 18px;
          line-height: 1.65;
          opacity: 0.85;
          color: #fff;
        }
        .yr-list div {
          margin-bottom: 6px;
        }
        @media (max-width: 900px) {
          .yr-container { flex-direction: column; }
          .yr-revenue { font-size: 36px; }
          .yr-card { padding: 28px 22px; }
          .yr-list { font-size: 16px; }
          .yr-heading h2 { font-size: 40px; }
          .yr-heading p { font-size: 18px; }
        }
      `}</style>

      <section className="yr-section">
        <div className="yr-heading">
          <h2>How We Engage</h2>
          <p>Every stage of our process is deliberate. There is no boilerplate — only honest conversation.</p>
        </div>
        <div className="yr-container">
          {cards.map((c) => (
            <div className="yr-card" key={c.phase}>
              <span className="yr-year">{c.phase}</span>
              <div className="yr-margin">
                Tone<br />
                <strong style={{ color: '#ff5722' }}>{c.tone}</strong>
              </div>
              <div className="yr-revenue">{c.revenue}</div>
              <div className="yr-revenue-sub">Our Focus</div>
              <div className="yr-milestone-title">Our Approach</div>
              <div className="yr-list">
                {c.milestones.map((m, i) => (
                  <div key={i}>{m}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
