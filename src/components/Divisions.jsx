function LegacySVG() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="283" height="283" fill="none" viewBox="0 0 283 283" style={{ width: '90%', height: 'auto', margin: '0 auto 25px', display: 'block' }}>
      <path fill="#FF4500" fillOpacity="0.6" d="M170.319 106.561h-14.194v7.254h14.194zM181.871 118.292h-7.075v14.465h7.075zM181.871 156.222h-7.075v14.461h7.075zM170.319 175.158h-14.194v7.254h14.194zM132.978 106.561h-14.199v7.254h14.199zM114.302 118.292h-7.071v14.465h7.071zM114.302 156.222h-7.071v14.461h7.071zM132.978 175.158h-14.199v7.254h14.199zM181.871 102.082V94.85h-21.899v7.232zM193.419 106.561h-7.071v22.3h7.071zM193.419 160.118h-7.071v22.294h7.071zM181.871 186.889h-21.899v7.211c0 .026 21.899.026 21.899.026zM129.125 102.082v-7.206c0-.026-21.894-.026-21.894-.026v7.232zM102.754 106.561h-7.08v22.3h7.08zM102.754 160.118h-7.08v22.294h7.08zM107.231 186.889v7.237h21.894v-7.237z" />
    </svg>
  )
}

function TransparencySVG() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="325" height="350" fill="none" viewBox="0 0 325 350" style={{ width: '90%', height: 'auto', margin: '0 auto 25px', display: 'block' }}>
      <g fill="#FF4500" clipPath="url(#clip0_197_160)">
        <path d="m181.307 125.35-.002 105.25c0 .396.016.796-.024 1.189-.045.452-.372.745-.776.763-.441.019-.804-.295-.841-.805a26 26 0 0 1-.055-1.947c.007-1.985.039-3.97.039-5.955q.003-50.568.002-101.135c0-.397-.017-.796.017-1.19.041-.469.338-.732.773-.745.445-.015.752.222.833.681.044.247.05.502.05.754 0 1.011-.009 2.021-.016 3.14M132.556 194.25l-.001 33.026c0 .361.014.725-.035 1.08-.055.394-.366.614-.771.621s-.716-.207-.806-.583c-.042-.173-.045-.357-.05-.537a43 43 0 0 1-.023-1.299q.015-35.083.029-70.166c.004-10.106.001-20.212.002-30.319 0-.36-.017-.725.026-1.081.051-.417.438-.711.836-.693.364.017.698.278.756.656.054.355.068.719.067 1.078-.002 1.264-.028 2.527-.028 3.79-.002 21.439-.002 42.879-.002 64.427M142.306 152.867v69.757c0 .361.016.724-.015 1.083-.041.462-.342.756-.751.785-.452.032-.815-.267-.873-.77a11 11 0 0 1-.045-1.19c.003-1.191.026-2.383.026-3.574q.003-44.086.002-88.172c0-.397-.016-.796.017-1.191.04-.475.324-.747.749-.776.472-.034.819.241.871.761.051.502.053 1.01.053 1.515-.009 7.221-.022 14.442-.034 21.772M215.381 133.583l-.001 93.993c0 .397.011.795-.023 1.19-.033.388-.343.629-.745.636-.412.007-.743-.215-.773-.599a29 29 0 0 1-.088-2.161c-.002-.902.052-1.804.052-2.706q.004-49.054.003-98.107c0-.397-.012-.795.013-1.191.029-.452.341-.749.754-.76a.76.76 0 0 1 .794.72c.042.611.055 1.226.053 1.839-.007 2.346-.025 4.692-.039 7.146" />
      </g>
      <defs>
        <clipPath id="clip0_197_160">
          <path fill="#fff" d="M0 93.5h325V256H0z" />
        </clipPath>
      </defs>
    </svg>
  )
}

function CredibilitySVG() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="283" height="283" fill="none" viewBox="0 0 283 283" style={{ width: '90%', height: 'auto', margin: '0 auto 25px', display: 'block' }}>
      <path fill="#FF4500" fillOpacity="0.6" d="M106.348 145.135a.896.896 0 0 0 0-1.294L42.295 82.34a.85.85 0 0 0-.604-.255.9.9 0 0 0-.37.077.87.87 0 0 0-.544.825v123.001c0 .534.38.755.545.824.164.07.586.193.971-.177z" />
      <path fill="#FF4500" fillOpacity="0.6" d="M141.821 145.358a.776.776 0 0 0 .017-1.07l-55.85-60.24c-.347-.403-.78-.301-.95-.237-.174.064-.576.274-.576.828v33.804l24.078 23.119a4.041 4.041 0 0 1 1.249 2.928 4.03 4.03 0 0 1-1.247 2.928L84.46 170.535v34.453c0 .555.402.764.576.828.17.064.604.168.95-.238z" />
    </svg>
  )
}

const pillars = [
  {
    title: 'Legacy',
    svg: <LegacySVG />,
    text: 'Your business will be respected, not dismantled. The name, the team, the relationships — we protect them. We are stewards, not strippers.',
  },
  {
    title: 'Transparency',
    svg: <TransparencySVG />,
    text: 'We tell you exactly what we plan to do, how we plan to run it, and what the transition looks like. No surprises, no fine print, no posturing.',
  },
  {
    title: 'Credibility',
    svg: <CredibilitySVG />,
    text: 'We do not make offers we cannot close. We do not promise things we cannot deliver. Our word is our track record — full stop.',
  },
]

export default function Divisions() {
  return (
    <>
      <style>{`
        .div-section {
          padding: 40px 20px 60px;
          font-family: 'Inter', sans-serif;
          background: #000;
          color: #fff;
        }
        .div-container {
          max-width: 1300px;
          margin: 0 auto;
        }
        .div-title {
          font-size: 58px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #fff;
        }
        .div-sub {
          font-size: 20px;
          opacity: 0.8;
          margin-bottom: 30px;
          color: #fff;
        }
        .div-grid {
          margin-top: 40px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        .div-card {
          background: #111;
          border-radius: 16px;
          padding: 40px 30px;
          text-align: left;
          border: 1px solid rgba(255,255,255,0.05);
          transition: all .3s ease;
        }
        .div-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,255,255,0.15);
        }
        .div-card-title {
          font-size: 26px;
          font-weight: 600;
          margin-bottom: 25px;
          color: #fff;
        }
        .div-card-text {
          font-size: 16px;
          opacity: 0.8;
          line-height: 1.5;
          color: #fff;
        }
        @media (max-width: 900px) {
          .div-grid { grid-template-columns: 1fr; }
          .div-title { font-size: 42px; }
          .div-sub { font-size: 18px; }
          .div-card { padding: 28px 22px; }
          .div-card-title { font-size: 22px; }
        }
      `}</style>

      <section className="div-section">
        <div className="div-container">
          <h2 className="div-title">What We Stand For</h2>
          <p className="div-sub">
            Three commitments we make to every seller — before, during, and after close.
          </p>
          <div className="div-grid">
            {pillars.map((p) => (
              <div className="div-card" key={p.title}>
                <div className="div-card-title">{p.title}</div>
                {p.svg}
                <p className="div-card-text">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
