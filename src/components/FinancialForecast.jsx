export default function FinancialForecast() {
  return (
    <>
      <style>{`
        .ff-section {
          padding: 70px 20px 100px;
          background: #000;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
        .ff-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .ff-title {
          font-size: 62px;
          font-weight: 700;
          color: #d6d6d6;
          margin-bottom: 15px;
        }
        .ff-subtitle {
          font-size: 22px;
          opacity: 0.7;
          margin-bottom: 60px;
          line-height: 1.45;
        }
        .ff-badge {
          float: right;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #ff5722;
        }
        .ff-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 35px;
          margin-top: 40px;
        }
        .ff-card {
          background: #0f0f0f;
          padding: 35px;
          border-radius: 18px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .ff-card-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #fff;
        }
        .ff-card-sub {
          font-size: 14px;
          opacity: 0.65;
          margin-bottom: 35px;
          color: #fff;
        }
        .ff-chart {
          width: 100%;
          height: 260px;
          position: relative;
          margin-bottom: 40px;
        }
        .ff-chart svg line {
          stroke: rgba(255,255,255,0.08);
          stroke-width: 0.5;
        }
        .ff-bars {
          position: absolute;
          bottom: 0;
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: space-evenly;
          align-items: flex-end;
          pointer-events: none;
        }
        .ff-bar {
          width: 55px;
          background: #ff5722;
          border-radius: 8px;
        }
        .ff-bar.y1 { height: 30px; }
        .ff-bar.y2 { height: 110px; }
        .ff-bar.y3 { height: 200px; }
        .ff-footer {
          font-size: 15px;
          opacity: 0.8;
          margin-top: 5px;
          color: #fff;
        }
        .ff-year {
          font-size: 13px;
          opacity: 0.6;
          margin-top: 4px;
          color: #fff;
        }
        .ff-disclaimer {
          margin-top: 40px;
          font-size: 12px;
          opacity: 0.45;
          text-align: center;
          line-height: 1.5;
          color: #fff;
          clear: both;
        }
        @media (max-width: 900px) {
          .ff-grid { grid-template-columns: 1fr; }
          .ff-title { font-size: 42px; }
          .ff-card { padding: 28px; }
          .ff-card-title { font-size: 16px; }
          .ff-subtitle { font-size: 18px; }
          .ff-badge { float: none; display: block; text-align: center; margin-bottom: 20px; }
        }
      `}</style>

      <section className="ff-section">
        <div className="ff-container">
          <div className="ff-badge">⬤ Why We Win</div>
          <h2 className="ff-title">Built Different</h2>
          <p className="ff-subtitle">
            Others say it. We show it. Our differentiation is not a claim — it is demonstrated through every interaction.
          </p>

          <div className="ff-grid">
            {/* Left card — discipline chart */}
            <div className="ff-card">
              <div className="ff-card-title">Diligence Before Everything</div>
              <div className="ff-card-sub">We do real diligence and ask real questions — no shortcuts</div>
              <div className="ff-chart">
                <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
                  <line x1="0" y1="15" x2="100" y2="15" />
                  <line x1="0" y1="30" x2="100" y2="30" />
                  <line x1="0" y1="45" x2="100" y2="45" />
                  <polygon
                    points="0,48 33,42 66,36 100,28 100,60 0,60"
                    fill="#CF4520"
                    opacity="0.95"
                  />
                  <polyline
                    points="0,48 33,42 66,36 100,28"
                    fill="none"
                    stroke="#FF5A2A"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <div className="ff-footer">Confidence compounds with every deal ⬈</div>
              <div className="ff-year">Year 1 → Year 5</div>
            </div>

            {/* Right card — deal velocity */}
            <div className="ff-card">
              <div className="ff-card-title">Plain Language. No Jargon.</div>
              <div className="ff-card-sub">We speak directly — no posturing, no finance-speak, just honest conversation</div>
              <div className="ff-chart">
                <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
                  <line x1="0" y1="15" x2="100" y2="15" />
                  <line x1="0" y1="30" x2="100" y2="30" />
                  <line x1="0" y1="45" x2="100" y2="45" />
                </svg>
                <div className="ff-bars">
                  <div className="ff-bar y1" />
                  <div className="ff-bar y2" />
                  <div className="ff-bar y3" />
                </div>
              </div>
              <div className="ff-footer">Trust built per interaction ⬈</div>
              <div className="ff-year">Outreach → LOI → Close</div>
            </div>
          </div>

          <p className="ff-disclaimer">
            SV Capital is a name people remember and ask about. That is not an accident — it is the point.
          </p>
        </div>
      </section>
    </>
  )
}
