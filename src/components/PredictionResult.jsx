import './PredictionResult.css'

function PredictionResult({ prediction, onReset }) {
  const getStressColor = (level) => {
    switch (level) {
      case 'Low': return '#22c55e'
      case 'Medium': return '#f59e0b'
      case 'High': return '#ef4444'
      default: return '#6b7280'
    }
  }

  const getStressEmoji = (level) => {
    switch (level) {
      case 'Low': return '😌'
      case 'Medium': return '😐'
      case 'High': return '😰'
      default: return '🤔'
    }
  }

  return (
    <div className="prediction-result">
      <div className="result-header">
        <h2>Your Stress Prediction</h2>
        <button onClick={onReset} className="reset-button">
          🔄 New Prediction
        </button>
      </div>
      
      <div className="stress-level-card">
        <div className="stress-indicator">
          <span className="stress-emoji">{getStressEmoji(prediction.level)}</span>
          <div className="stress-info">
            <h3 style={{ color: getStressColor(prediction.level) }}>
              {prediction.level} Stress Level
            </h3>
            <div className="stress-bar">
              <div 
                className="stress-fill"
                style={{ 
                  width: `${(prediction.score / 75) * 100}%`,
                  backgroundColor: getStressColor(prediction.level)
                }}
              ></div>
            </div>
            <p className="stress-score">Stress Score: {prediction.score}/75</p>
          </div>
        </div>
      </div>

      <div className="suggestions-section">
        <h3>💡 Personalized Recommendations</h3>
        <ul className="suggestions-list">
          {prediction.suggestions.map((suggestion, index) => (
            <li key={index} className="suggestion-item">
              <span className="suggestion-icon">✨</span>
              {suggestion}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default PredictionResult