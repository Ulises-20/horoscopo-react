import { useState } from 'react'
import { getZodiacSign, parseDate } from './zodiacData'
import ReloadPrompt from './ReloadPrompt'
import './App.css'
import './pwa-enhancements.css'

function App() {
  const [name, setName] = useState('')
  const [birthDate, setBirthDate] = useState('')
  const [zodiacSign, setZodiacSign] = useState(null)
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}

    // Validate name
    if (!name.trim()) {
      newErrors.name = 'Por favor, introduce tu nombre'
    }

    // Validate and parse date
    if (!birthDate.trim()) {
      newErrors.birthDate = 'Por favor, introduce tu fecha de nacimiento'
    } else {
      const parsedDate = parseDate(birthDate)
      if (!parsedDate) {
        newErrors.birthDate = 'Formato de fecha inválido. Usa dd/mm/yyyy'
      } else {
        const sign = getZodiacSign(parsedDate)
        setZodiacSign(sign)
      }
    }

    setErrors(newErrors)
  }

  const handleDateChange = (e) => {
    let value = e.target.value.replace(/[^\d]/g, '') // Remove non-digits
    
    // Auto-format with slashes
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2)
    }
    if (value.length >= 5) {
      value = value.substring(0, 5) + '/' + value.substring(5, 9)
    }
    
    setBirthDate(value)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔮 Horóscopo React 🔮</h1>
        <p>Descubre tu signo zodiacal y conoce tu personalidad</p>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Left Section - Input Form */}
          <div className="input-section">
            <form onSubmit={handleSubmit} className="horoscope-form">
              <div className="form-group">
                <label htmlFor="name">Nombre:</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Introduce tu nombre"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="birthDate">Fecha de Nacimiento:</label>
                <input
                  type="text"
                  id="birthDate"
                  value={birthDate}
                  onChange={handleDateChange}
                  placeholder="dd/mm/yyyy"
                  maxLength="10"
                  className={errors.birthDate ? 'error' : ''}
                />
                {errors.birthDate && <span className="error-message">{errors.birthDate}</span>}
              </div>

              <button type="submit" className="submit-btn">
                🌟 Descubrir mi Signo 🌟
              </button>
            </form>
          </div>

          {/* Right Section - Zodiac Display */}
          <div className="result-section">
            {zodiacSign ? (
              <div className="zodiac-result">
                <div className="zodiac-header">
                  <h2>Tu Signo es: {zodiacSign.name}</h2>
                  <div className="zodiac-symbol">{zodiacSign.image}</div>
                </div>
                
                <div className="zodiac-info">
                  <div className="element-badge">
                    <span>Elemento: {zodiacSign.element}</span>
                  </div>
                </div>

                <div className="horoscope-description">
                  <h3>{name}:</h3>
                  <p>{zodiacSign.description}</p>
                </div>
              </div>
            ) : (
              <div className="placeholder">
                <div className="zodiac-symbol">✨</div>
                <p>Introduce tu nombre y fecha de nacimiento para descubrir tu signo zodiacal</p>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <ReloadPrompt />
    </div>
  )
}

export default App
