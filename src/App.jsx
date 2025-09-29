import { useState } from 'react'
import StressForm from './components/StressForm'
import PredictionResult from './components/PredictionResult'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    academicPerformance: '',
    sleepHours: '',
    screenTime: ''
  })
  const [prediction, setPrediction] = useState(null)
  const [showDashboard, setShowDashboard] = useState(false)

  const handleFormSubmit = (data) => {
    setFormData(data)
    
    // Static prediction logic
    const academic = parseFloat(data.academicPerformance)
    const sleep = parseFloat(data.sleepHours)
    const screen = parseFloat(data.screenTime)
    
    let stressLevel = 'Low'
    let stressScore = 0
    
    // Calculate stress based on static rules
    if (academic < 60) stressScore += 30
    else if (academic < 80) stressScore += 15
    else stressScore += 5
    
    if (sleep < 6) stressScore += 25
    else if (sleep < 7) stressScore += 15
    else if (sleep > 9) stressScore += 10
    else stressScore += 5
    
    if (screen > 8) stressScore += 20
    else if (screen > 6) stressScore += 15
    else if (screen > 4) stressScore += 10
    else stressScore += 5
    
    if (stressScore >= 50) stressLevel = 'High'
    else if (stressScore >= 30) stressLevel = 'Medium'
    
    setPrediction({
      level: stressLevel,
      score: stressScore,
      suggestions: generateSuggestions(stressLevel, data)
    })
    
    setShowDashboard(true)
  }

  const generateSuggestions = (level, data) => {
    const suggestions = []
    
    if (parseFloat(data.sleepHours) < 7) {
      suggestions.push("Try to maintain 7-9 hours of sleep per night for optimal mental health")
    }
    
    if (parseFloat(data.screenTime) > 6) {
      suggestions.push("Consider reducing screen time to under 4 hours daily outside of study")
    }
    
    if (parseFloat(data.academicPerformance) < 70) {
      suggestions.push("Create a structured study schedule and seek help from teachers or tutors")
    }
    
    suggestions.push("Practice deep breathing exercises for 5-10 minutes daily")
    suggestions.push("Take regular breaks during study sessions using the 25-5 technique")
    
    if (level === 'High') {
      suggestions.push("Consider speaking with a counselor or trusted adult about your stress")
    }
    
    return suggestions.slice(0, 5)
  }

  const resetApp = () => {
    setFormData({
      academicPerformance: '',
      sleepHours: '',
      screenTime: ''
    })
    setPrediction(null)
    setShowDashboard(false)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 Student Stress Predictor</h1>
        <p>Understand and manage your stress levels for better academic performance</p>
      </header>

      <main className="app-main">
        <StressForm onSubmit={handleFormSubmit} formData={formData} />
        
        {prediction && (
          <PredictionResult 
            prediction={prediction} 
            onReset={resetApp}
          />
        )}
        
        {showDashboard && (
          <Dashboard 
            formData={formData} 
            prediction={prediction}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>💡 Remember: This is a tool for awareness. For serious concerns, consult a professional.</p>
      </footer>
    </div>
  )
}

export default App