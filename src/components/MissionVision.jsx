const items = [
  {
    title: 'Stewardship',
    text: 'We carry forward what was built, not tear it down. The name, the team, the relationships built over decades — we protect them.',
  },
  {
    title: 'Discipline',
    text: 'We move deliberately, diligence first, always. We do not make offers we cannot close. We do not promise things we cannot deliver.',
  },
  {
    title: 'Respect',
    text: 'We treat every owner as the expert they are. We listen more than we talk. We earn trust through every interaction, not a pitch deck.',
  },
  {
    title: 'Continuity',
    text: 'Employees, customers, and culture are protected. We run the business the same way it was built — with care for the people it serves.',
  },
  {
    title: 'Excellence',
    text: 'We operate at the standard of the SV badge — no compromise. Not faster. Not louder. Just better, in every detail.',
  },
]

export default function MissionVision() {
  return (
    <>
      <style>{`
        .mv-section {
          padding: 20px 20px 40px;
          font-family: 'Inter', sans-serif;
          background: #fff;
        }
        .mv-container {
          max-width: 1100px;
          margin: 0 auto;
        }
        .mv-title {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 12px;
          color: #000;
        }
        .mv-text {
          font-size: 22px;
          line-height: 1.45;
          font-weight: 300;
          max-width: 850px;
          color: #000;
          margin-bottom: 25px;
        }
        .mv-divider {
          width: 100%;
          height: 1px;
          background: #ddd;
          margin: 25px 0;
        }
        @media (max-width: 768px) {
          .mv-section { padding: 30px 15px; }
          .mv-title { font-size: 36px; }
          .mv-text { font-size: 18px; line-height: 1.5; padding: 0 10px; }
        }
      `}</style>

      <section className="mv-section">
        <div className="mv-container">
          {items.map((item) => (
            <div key={item.title}>
              <h2 className="mv-title">{item.title}</h2>
              <p className="mv-text">{item.text}</p>
              <div className="mv-divider" />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
