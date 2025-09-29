import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import './Dashboard.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

function Dashboard({ formData, prediction }) {
  const chartRef = useRef()

  // Stress factors comparison chart data
  const factorsData = {
    labels: ['Academic Performance', 'Sleep Quality', 'Screen Time'],
    datasets: [
      {
        label: 'Stress Impact',
        data: [
          parseFloat(formData.academicPerformance) < 70 ? 70 : 30,
          parseFloat(formData.sleepHours) < 7 ? 80 : 20,
          parseFloat(formData.screenTime) > 6 ? 75 : 25,
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(16, 185, 129, 1)',
          'rgba(245, 158, 11, 1)',
        ],
        borderWidth: 2,
      },
    ],
  }

  // Stress level distribution (dummy data for visualization)
  const stressDistribution = {
    labels: ['Low Stress', 'Medium Stress', 'High Stress'],
    datasets: [
      {
        data: [45, 35, 20], // Dummy percentages
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 2,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Your Stress Factors Analysis',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'Student Population Stress Levels',
      },
    },
  }

  const getHealthStatus = (value, type) => {
    switch (type) {
      case 'academic':
        if (value >= 80) return { status: 'Excellent', color: '#22c55e' }
        if (value >= 70) return { status: 'Good', color: '#f59e0b' }
        return { status: 'Needs Improvement', color: '#ef4444' }
      case 'sleep':
        if (value >= 7 && value <= 9) return { status: 'Optimal', color: '#22c55e' }
        if (value >= 6) return { status: 'Fair', color: '#f59e0b' }
        return { status: 'Poor', color: '#ef4444' }
      case 'screen':
        if (value <= 4) return { status: 'Healthy', color: '#22c55e' }
        if (value <= 6) return { status: 'Moderate', color: '#f59e0b' }
        return { status: 'Excessive', color: '#ef4444' }
      default:
        return { status: 'Unknown', color: '#6b7280' }
    }
  }

  return (
    <div className="dashboard">
      <h2>📈 Your Stress Dashboard</h2>
      
      <div className="dashboard-grid">
        <div className="stat-cards">
          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">🎯</span>
              <h3>Academic Performance</h3>
            </div>
            <div className="stat-value">{formData.academicPerformance}%</div>
            <div 
              className="stat-status" 
              style={{ color: getHealthStatus(parseFloat(formData.academicPerformance), 'academic').color }}
            >
              {getHealthStatus(parseFloat(formData.academicPerformance), 'academic').status}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">😴</span>
              <h3>Sleep Hours</h3>
            </div>
            <div className="stat-value">{formData.sleepHours}h</div>
            <div 
              className="stat-status"
              style={{ color: getHealthStatus(parseFloat(formData.sleepHours), 'sleep').color }}
            >
              {getHealthStatus(parseFloat(formData.sleepHours), 'sleep').status}
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <span className="stat-icon">📱</span>
              <h3>Screen Time</h3>
            </div>
            <div className="stat-value">{formData.screenTime}h</div>
            <div 
              className="stat-status"
              style={{ color: getHealthStatus(parseFloat(formData.screenTime), 'screen').color }}
            >
              {getHealthStatus(parseFloat(formData.screenTime), 'screen').status}
            </div>
          </div>

          <div className="stat-card prediction-card">
            <div className="stat-header">
              <span className="stat-icon">🔮</span>
              <h3>Stress Level</h3>
            </div>
            <div className="stat-value">{prediction.level}</div>
            <div 
              className="stat-status"
              style={{ 
                color: prediction.level === 'Low' ? '#22c55e' : 
                       prediction.level === 'Medium' ? '#f59e0b' : '#ef4444' 
              }}
            >
              Score: {prediction.score}/75
            </div>
          </div>
        </div>

        <div className="charts-section">
          <div className="chart-container">
            <div className="chart-wrapper">
              <Bar ref={chartRef} data={factorsData} options={chartOptions} />
            </div>
          </div>

          <div className="chart-container">
            <div className="chart-wrapper">
              <Doughnut data={stressDistribution} options={doughnutOptions} />
            </div>
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>📝 Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <h4>Sleep Impact</h4>
            <p>
              {parseFloat(formData.sleepHours) < 7 
                ? "Your sleep is below recommended levels. Consider improving sleep hygiene for better stress management."
                : "Your sleep pattern looks healthy! This positively impacts your stress levels."
              }
            </p>
          </div>
          
          <div className="insight-card">
            <h4>Academic Balance</h4>
            <p>
              {parseFloat(formData.academicPerformance) < 70 
                ? "Academic stress might be high. Consider study techniques and seeking support."
                : "You're maintaining good academic performance. Keep up the balanced approach!"
              }
            </p>
          </div>
          
          <div className="insight-card">
            <h4>Digital Wellness</h4>
            <p>
              {parseFloat(formData.screenTime) > 6 
                ? "High screen time may contribute to stress. Try digital breaks and mindful usage."
                : "Your screen time is within healthy limits. Great digital wellness habits!"
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard