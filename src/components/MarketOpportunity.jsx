export default function MarketOpportunity() {
  return (
    <>
      <style>{`
        .market-section {
          padding: 50px 20px 70px;
          background: #000;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
        .market-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .market-title {
          font-size: 62px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #d6d6d6;
        }
        .market-subtitle {
          font-size: 22px;
          opacity: 0.7;
          margin-bottom: 40px;
          line-height: 1.45;
        }
        .market-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px;
          align-items: start;
        }
        .market-card {
          background: #0d0d0d;
          padding: 40px 32px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 0 20px rgba(255,69,0,0.03);
          transition: .3s ease;
        }
        .market-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,69,0,0.25);
        }
        .market-label {
          font-size: 14px;
          font-weight: 600;
          color: #ff4500;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
        }
        .market-label::before {
          content: "■";
          font-size: 10px;
          color: #ff4500;
        }
        .market-left-title {
          font-size: 28px;
          font-weight: 500;
          margin-bottom: 25px;
          line-height: 1.35;
          color: #e5e5e5;
        }
        .market-left-sub {
          margin-top: 30px;
        }
        .market-left-sub .market-label {
          margin-bottom: 10px;
        }
        .market-block {
          margin-bottom: 50px;
        }
        .market-block-title {
          font-size: 38px;
          font-weight: 600;
          margin-bottom: 14px;
          color: #e5e5e5;
        }
        .market-block-text {
          font-size: 18px;
          opacity: 0.7;
          line-height: 1.45;
          max-width: 500px;
          margin-bottom: 25px;
        }
        .market-line {
          height: 1px;
          background: rgba(255,255,255,0.08);
          width: 100%;
          margin: 20px 0;
        }
        @media (max-width: 900px) {
          .market-grid { grid-template-columns: 1fr; gap: 40px; }
          .market-title { font-size: 42px; }
          .market-block-title { font-size: 30px; }
          .market-card { padding: 28px 22px; }
          .market-left-title { font-size: 22px; }
          .market-block-text { font-size: 16px; }
        }
      `}</style>

      <section className="market-section">
        <div className="market-container">
          <h2 className="market-title">Who We Buy From</h2>
          <p className="market-subtitle">
            Our primary counterpart in any transaction is the owner-operator who built the business themselves.
          </p>

          <div className="market-grid">
            <div className="market-card">
              <div className="market-label">Seller Profile</div>
              <div className="market-left-title">
                20–40 years of ownership. Approaching retirement or a life transition — not distress. Proud of what they built.
              </div>
              <div className="market-left-sub">
                <div className="market-label">What They Want</div>
                <div className="market-left-title" style={{ fontSize: '24px', marginBottom: 0 }}>
                  A buyer who will actually run the business — not hollow it out
                </div>
              </div>
            </div>

            <div>
              <div className="market-block">
                <div className="market-label">What Wins With This Audience</div>
              </div>
              <div className="market-block">
                <h3 className="market-block-title">Trust Over Time</h3>
                <p className="market-block-text">
                  The sellers we target are not won with pitch decks. They are won with credibility through directness, earned over every interaction.
                </p>
                <div className="market-line" />
              </div>
              <div className="market-block">
                <h3 className="market-block-title">Loyalty First</h3>
                <p className="market-block-text">
                  They are loyal to employees and customers. They worry about what happens to them. So do we — that alignment is the foundation of our deals.
                </p>
                <div className="market-line" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
