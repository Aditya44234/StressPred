import { useState } from 'react'
import './StressForm.css'

function StressForm({ onSubmit, formData }) {
  const [localData, setLocalData] = useState(formData)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setLocalData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!localData.academicPerformance || localData.academicPerformance < 0 || localData.academicPerformance > 100) {
      newErrors.academicPerformance = 'Please enter a valid percentage (0-100)'
    }
    
    if (!localData.sleepHours || localData.sleepHours < 0 || localData.sleepHours > 24) {
      newErrors.sleepHours = 'Please enter valid sleep hours (0-24)'
    }
    
    if (!localData.screenTime || localData.screenTime < 0 || localData.screenTime > 24) {
      newErrors.screenTime = 'Please enter valid screen time hours (0-24)'
    }
    
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length === 0) {
      onSubmit(localData)
    } else {
      setErrors(newErrors)
    }
  }

  return (
    <div className="stress-form-container">
      <h2>📊 Tell us about yourself</h2>
      <form onSubmit={handleSubmit} className="stress-form">
        <div className="form-group">
          <label htmlFor="academicPerformance">
            🎯 Academic Performance (%)
            <span className="help-text">Your current overall grade percentage</span>
          </label>
          <input
            type="number"
            id="academicPerformance"
            name="academicPerformance"
            value={localData.academicPerformance}
            onChange={handleChange}
            placeholder="e.g., 85"
            min="0"
            max="100"
            className={errors.academicPerformance ? 'error' : ''}
          />
          {errors.academicPerformance && <span className="error-message">{errors.academicPerformance}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="sleepHours">
            😴 Sleep Hours per Night
            <span className="help-text">Average hours you sleep each night</span>
          </label>
          <input
            type="number"
            id="sleepHours"
            name="sleepHours"
            value={localData.sleepHours}
            onChange={handleChange}
            placeholder="e.g., 7.5"
            min="0"
            max="24"
            step="0.5"
            className={errors.sleepHours ? 'error' : ''}
          />
          {errors.sleepHours && <span className="error-message">{errors.sleepHours}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="screenTime">
            📱 Daily Screen Time (hours)
            <span className="help-text">Hours spent on phone/apps per day</span>
          </label>
          <input
            type="number"
            id="screenTime"
            name="screenTime"
            value={localData.screenTime}
            onChange={handleChange}
            placeholder="e.g., 4.5"
            min="0"
            max="24"
            step="0.5"
            className={errors.screenTime ? 'error' : ''}
          />
          {errors.screenTime && <span className="error-message">{errors.screenTime}</span>}
        </div>

        <button type="submit" className="predict-button">
          🔮 Predict My Stress Level
        </button>
      </form>
    </div>
  )
}

export default StressForm