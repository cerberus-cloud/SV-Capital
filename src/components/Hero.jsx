export default function Hero() {
  return (
    <>
      <style>{`
        .pn-hero {
          padding: 10px 20px 50px;
          background: #ffffff;
          text-align: center;
          font-family: 'Inter', sans-serif;
        }
        .pn-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .pn-title {
          font-size: 72px;
          font-weight: 700;
          line-height: 1.05;
          margin-bottom: 6px;
          color: #000;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .pn-superveloce {
          font-size: 18px;
          font-style: italic;
          color: #555;
          margin-bottom: 28px;
          letter-spacing: 0.06em;
        }
        .pn-description {
          max-width: 750px;
          margin: 0 auto 35px;
          font-size: 22px;
          line-height: 1.35;
          color: #000;
          font-weight: 300;
        }
        .pn-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          max-width: 900px;
          margin: 0 auto;
          gap: 10px;
        }
        .pn-stat {
          text-align: center;
        }
        .pn-number {
          font-size: 44px;
          font-weight: 600;
          margin-bottom: 4px;
          color: #000;
        }
        .pn-label {
          font-size: 15px;
          opacity: 0.7;
          color: #000;
        }
        @media (max-width: 768px) {
          .pn-title { font-size: 40px; }
          .pn-description { font-size: 18px; }
          .pn-number { font-size: 32px; }
          .pn-stats { grid-template-columns: 1fr; gap: 20px; }
        }
        @media (max-width: 600px) {
          .pn-hero { padding: 40px 15px; }
          .pn-description { font-size: 17px; line-height: 1.45; padding: 0 10px; }
          .pn-stats { max-width: 100%; gap: 28px; }
        }
      `}</style>

      <section className="pn-hero">
        <div className="pn-container">
          <h1 className="pn-title">SV Capital</h1>
          <p className="pn-superveloce">SuperVeloce</p>
          <p className="pn-description">
            We acquire businesses built to last — and make sure they do.
          </p>
          <div className="pn-stats">
            <div className="pn-stat">
              <div className="pn-number">$2M–$5M</div>
              <div className="pn-label">Enterprise Value Range</div>
            </div>
            <div className="pn-stat">
              <div className="pn-number">3–5 Yrs</div>
              <div className="pn-label">Operational Hold</div>
            </div>
            <div className="pn-stat">
              <div className="pn-number">20+</div>
              <div className="pn-label">Years Typical Seller Tenure</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
