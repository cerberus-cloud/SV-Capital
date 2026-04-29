const features = [
  {
    icon: '◈',
    title: 'We Are Not a Turnaround Shop',
    desc: 'We buy businesses that are already working. We are not looking for fixer-uppers. We are looking for something worth carrying forward.',
  },
  {
    icon: '⬡',
    title: 'We Are Not Absentee Owners',
    desc: 'We are operators. We will be in the business, running the business — not managing from a spreadsheet a thousand miles away.',
  },
  {
    icon: '◎',
    title: 'We Are Not Fast-Moving Generalists',
    desc: 'We are deliberate and specific. There is a difference between slow and patient. We are the latter — and we think that matters.',
  },
  {
    icon: '◆',
    title: 'We Have a Name With a Story',
    desc: 'SuperVeloce. The SV badge means perfected, not rushed. It means refusing to leave anything on the table. That is what we bring to every acquisition.',
  },
]

export default function Foresight() {
  return (
    <>
      <style>{`
        .fs-section {
          padding: 80px 20px 40px;
          font-family: 'Inter', sans-serif;
          background: #fff;
          color: #111;
        }
        .fs-container {
          max-width: 1350px;
          margin: 0 auto;
        }
        .fs-badge {
          float: right;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: #ff5722;
          opacity: 0.85;
        }
        .fs-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #111;
        }
        .fs-subtitle {
          font-size: 22px;
          opacity: 0.7;
          max-width: 700px;
          line-height: 1.45;
          margin-bottom: 60px;
          color: #111;
        }
        .fs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          row-gap: 50px;
          column-gap: 60px;
          margin-bottom: 100px;
        }
        .fs-item-title {
          font-size: 26px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 16px;
          color: #111;
          margin-bottom: 8px;
        }
        .fs-icon {
          font-size: 26px;
          color: #ff4500;
        }
        .fs-item-desc {
          font-size: 16px;
          opacity: 0.7;
          margin-top: 6px;
          max-width: 450px;
          line-height: 1.55;
          color: #111;
        }
        .fs-vision-box {
          background: #fafafa;
          padding: 80px 40px;
          border-radius: 20px;
          text-align: center;
          max-width: 1100px;
          margin: 0 auto 60px;
          border: 1px solid rgba(0,0,0,0.05);
        }
        .fs-year {
          font-size: 40px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #111;
        }
        .fs-vision-title {
          font-size: 38px;
          font-weight: 600;
          margin-bottom: 14px;
          color: #111;
        }
        .fs-vision-sub {
          font-size: 20px;
          opacity: 0.7;
          max-width: 850px;
          margin: 0 auto 40px;
          line-height: 1.5;
          color: #111;
          font-style: italic;
        }
        .fs-btn {
          background: #ff5722;
          color: #fff;
          padding: 16px 40px;
          border-radius: 8px;
          font-size: 18px;
          font-weight: 500;
          text-decoration: none;
          display: inline-block;
          transition: background 0.2s;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
        }
        .fs-btn:hover {
          background: #e64a19;
        }
        .fs-footer {
          text-align: center;
          padding: 40px 0 30px;
          border-top: 1px solid #eee;
        }
        .fs-footer-logo {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #111;
          margin-bottom: 4px;
        }
        .fs-footer-sub {
          font-size: 12px;
          font-style: italic;
          color: #888;
          margin-bottom: 20px;
          letter-spacing: 0.06em;
        }
        .fs-footer-copy {
          font-size: 12px;
          opacity: 0.45;
          color: #111;
        }
        @media (max-width: 900px) {
          .fs-grid { grid-template-columns: 1fr; gap: 40px; }
          .fs-title { font-size: 46px; }
          .fs-vision-title { font-size: 30px; }
          .fs-year { font-size: 34px; }
        }
        @media (max-width: 600px) {
          .fs-section { padding: 50px 16px 30px; }
          .fs-title { font-size: 38px; }
          .fs-subtitle { font-size: 18px; max-width: 100%; }
          .fs-badge { float: none; display: block; text-align: center; margin-bottom: 20px; }
          .fs-grid { row-gap: 30px; column-gap: 0; padding: 0 4px; }
          .fs-item-title { font-size: 20px; gap: 10px; }
          .fs-item-desc { font-size: 15px; max-width: 100%; }
          .fs-vision-box { padding: 50px 20px; }
          .fs-year { font-size: 30px; }
          .fs-vision-title { font-size: 26px; }
          .fs-vision-sub { font-size: 17px; }
        }
      `}</style>

      <section className="fs-section">
        <div className="fs-container">
          <div className="fs-badge">⬤ What We Are Not</div>
          <h2 className="fs-title">How We're Different</h2>
          <p className="fs-subtitle">
            We don't claim to be different. We act differently — from the very first contact.
          </p>

          <div className="fs-grid">
            {features.map((f) => (
              <div key={f.title}>
                <div className="fs-item-title">
                  <span className="fs-icon">{f.icon}</span>
                  {f.title}
                </div>
                <p className="fs-item-desc">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="fs-vision-box">
            <div className="fs-year">SV Capital</div>
            <h3 className="fs-vision-title">You built something worth owning.</h3>
            <p className="fs-vision-sub">
              "We're the buyer who knows that."
            </p>
            <a href="mailto:hello@svcapital.com" className="fs-btn">
              Start a Conversation
            </a>
          </div>

          <div className="fs-footer">
            <div className="fs-footer-logo">SV Capital</div>
            <div className="fs-footer-sub">SuperVeloce</div>
            <div className="fs-footer-copy">
              © {new Date().getFullYear()} SV Capital — We acquire businesses built to last and make sure they do.
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
