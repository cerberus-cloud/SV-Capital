export default function CoreStructure() {
  return (
    <>
      <style>{`
        .cs-section {
          padding: 20px 20px 50px;
          font-family: 'Inter', sans-serif;
          background: #fff;
        }
        .cs-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .cs-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 30px;
          color: #000;
        }
        .cs-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 60px;
        }
        .cs-video {
          width: 48%;
        }
        .cs-video video {
          width: 100%;
          display: block;
          border-radius: 0;
        }
        .cs-video img {
          width: 100%;
          display: block;
        }
        .cs-text {
          width: 48%;
          font-size: 22px;
          line-height: 1.4;
          font-weight: 300;
          color: #000;
        }
        .cs-pull {
          font-size: 28px;
          font-weight: 500;
          font-style: italic;
          color: #111;
          border-left: 3px solid #ff4500;
          padding-left: 24px;
          margin-bottom: 24px;
          line-height: 1.35;
        }
        @media (max-width: 900px) {
          .cs-section { padding: 30px 15px; }
          .cs-content { flex-direction: column; text-align: center; }
          .cs-video, .cs-text { width: 100%; }
          .cs-title { font-size: 36px; }
          .cs-text { font-size: 18px; line-height: 1.5; }
          .cs-pull { font-size: 22px; }
        }
      `}</style>

      <section className="cs-section">
        <div className="cs-container">
          <h2 className="cs-title">Who We Are</h2>

          <div className="cs-content">
            <div className="cs-video">
              <video autoPlay loop muted playsInline>
                <source src="https://www.hyperfocusedholdings.com/hyper.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="cs-text">
              <p className="cs-pull">
                "The SV is not what you build when you want to go fast. It is what you build when you refuse to leave anything on the table."
              </p>
              SV Capital is a private acquisition firm focused on established small businesses with enterprise values of $2–5 million. We acquire from founders and operators who have spent decades building something real — and we serve as the steward those businesses deserve.
            </div>
          </div>

          <div className="cs-content">
            <div className="cs-text">
              Tens of thousands of small American businesses change hands every year under the wrong terms, to the wrong buyers, for the wrong reasons. SV Capital was built around a different premise: that a well-run business, properly transferred, continues to compound value for years. Our job is not to extract — it is to extend.
            </div>
            <div className="cs-video">
              <img
                src="https://storage.googleapis.com/msgsndr/AbZT5zpEcOYoq8FEVK2A/media/696272bef8a93bf9b279f3b1.png"
                alt="SV Capital"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
