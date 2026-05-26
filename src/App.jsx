import './App.css'

export const App = () => {
  return (
    <div className="container">
      <img
        src="/favicon.svg"
        alt="Bykor"
        className="logo"
      />

      <svg
        className="rocket"
        width="96"
        height="96"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M40 80 L50 96 L60 80" stroke="#00ffff" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M34 72 L24 88 L36 84" stroke="#00ffff" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M66 72 L76 88 L64 84" stroke="#00ffff" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="34" y="36" width="32" height="44" rx="5" stroke="#00ffff" strokeWidth="2.5" />
        <path d="M34 36 C34 20 50 6 50 6 C50 6 66 20 66 36" stroke="#00ffff" strokeWidth="2.5" />
        <circle cx="50" cy="54" r="7" stroke="#00ffff" strokeWidth="2.5" />
        <circle cx="50" cy="54" r="2.5" fill="#00ffff" />
      </svg>

      <h1>Estamos en construcción</h1>
      <p>Pronto estaremos con más cambios</p>
    </div>
  )
}

export default App
