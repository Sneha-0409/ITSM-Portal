
import heroImg from './assets/heroImg.png'
import './App.css'

function App() {
  return (
    <main className="login-page">

      <div
        className="background-image"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      <div className="background-overlay"></div>

      <section className="brand-content">
        <h1 className="hero-title">
          One platform.
          <br />
          Better IT services.
        </h1>

        <p className="hero-description">
          A unified platform for managing IT incidents,
          service requests and assets.
        </p>

        <div className="accent-line"></div>
      </section>

      <section className="login-card">
        <h2>Welcome back</h2>
        <p>Sign in to access the NCL ITSM Portal.</p>

        <label htmlFor="email" className="email-label">
          Official Email / User ID
        </label>

        <input
          type="text"
          id="email"
          className="email-input"
          placeholder="094XXXXXX"
        />

        <label htmlFor="password" className="password-label">
          Password
        </label>

        <input
          type="text"
          id="password"
          className="password-input"
          placeholder="••••••••"
        />

        <a href="#" className="forgot-pass">Forgot Password ?</a>
      </section>

    </main>
  )
}

export default App
