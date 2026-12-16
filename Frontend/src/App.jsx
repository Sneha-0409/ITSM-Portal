
import heroImg from './assets/heroImg.png'
import nclLogo from './assets/nclLogo.png'
import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'


function App() {
  const [userAuthentication, setUserAuthentication] = useState([])

  useEffect(() => {
    axios.get('/api/userAuthentication')
      .then((response) => {
        console.log("Backend response:", response.data)
        setUserAuthentication(response.data)
      }).catch((error) => {
        console.log(error)
      })
  }, [])

  return (
    <main className="login-page">

      <div
        className="background-image"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      <div className="background-overlay"></div>

      <div className="logo">
        <img src={nclLogo} alt="NCL Logo" />
        <div className="logo-divider"></div>
        <div className="logo-text">
          <span className="logo-title">NCL</span>
          <span className="logo-subtitle">NORTHERN COALFIELDS LIMITED</span>
        </div>
      </div>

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
          type="password"
          id="password"
          className="password-input"
          placeholder="Enter your password"
          onChange={(e) => console.log("Password:", e.target.value)}
        />

        <a href="#" className="forgot-pass">Forgot Password ?</a>

        <button className="sign-in">Sign In</button>
      </section>
      <div className="brand-footer">
        IT SERVICE MANAGEMENT PORTAL
      </div>

    </main>
  )
}

export default App
