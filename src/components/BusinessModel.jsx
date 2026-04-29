const rows = [
  {
    division: 'Service',
    streams: 'Recurring customer relationships, low capital intensity, transferable operations',
    margin: 'Primary Target',
  },
  {
    division: 'Light Mfg',
    streams: 'Durable product lines, skilled workforce, regional market dominance',
    margin: 'Secondary Target',
  },
  {
    division: 'Franchise',
    streams: 'Proven systems, brand support, predictable unit economics',
    margin: 'Secondary Target',
  },
]

export default function BusinessModel() {
  return (
    <>
      <style>{`
        .business-section {
          padding: 60px 20px 90px;
          background: #000;
          color: #fff;
          font-family: 'Inter', sans-serif;
        }
        .business-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .business-title {
          font-size: 62px;
          font-weight: 700;
          margin-bottom: 12px;
          color: #d6d6d6;
        }
        .business-subtitle {
          font-size: 22px;
          opacity: 0.7;
          margin-bottom: 70px;
          line-height: 1.45;
        }
        .business-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        .business-header-row th {
          text-transform: uppercase;
          font-size: 13px;
          opacity: 0.45;
          letter-spacing: 0.6px;
          padding-bottom: 18px;
          font-weight: 400;
          text-align: left;
        }
        .business-header-row th:last-child {
          text-align: right;
        }
        .business-row {
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .business-row:last-child {
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .business-cell {
          padding: 26px 0;
          vertical-align: top;
          white-space: normal;
          word-break: normal;
          overflow-wrap: anywhere;
        }
        .business-division {
          font-size: 24px;
          font-weight: 500;
          color: #e5e5e5;
          width: 22%;
        }
        .business-streams {
          font-size: 18px;
          opacity: 0.7;
          line-height: 1.45;
          width: 55%;
        }
        .business-margin {
          font-size: 22px;
          font-weight: 500;
          color: #d6d6d6;
          width: 23%;
          text-align: right;
        }
        @media (max-width: 900px) {
          .business-header-row { display: none; }
          .business-row {
            display: flex;
            flex-direction: column;
            padding: 16px 0;
            border-top: 1px solid rgba(255,255,255,0.15);
          }
          .business-cell {
            width: 100% !important;
            padding: 10px 0;
            display: block;
          }
          .business-division,
          .business-streams,
          .business-margin {
            width: 100% !important;
            text-align: left !important;
            font-size: 18px;
          }
          .business-margin { margin-top: 8px; }
          .business-title { font-size: 40px; }
          .business-subtitle { font-size: 18px; }
        }
      `}</style>

      <section className="business-section">
        <div className="business-container">
          <h2 className="business-title">Target Industries</h2>
          <p className="business-subtitle">
            We focus on sectors with durable operations, loyal customer bases, and strong owner-operator roots.
          </p>
          <table className="business-table">
            <thead>
              <tr className="business-header-row">
                <th className="business-division">Industry</th>
                <th className="business-streams">Why We Buy Here</th>
                <th className="business-margin">Priority</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr className="business-row" key={r.division}>
                  <td className="business-cell business-division">{r.division}</td>
                  <td className="business-cell business-streams">{r.streams}</td>
                  <td className="business-cell business-margin">{r.margin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
