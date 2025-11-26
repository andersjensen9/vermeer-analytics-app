import { useEffect, useState } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'
import './EnginePerformance.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface EnginePerformanceProps {
  onNavigate: (view: string) => void
}

interface EngineData {
  totalEngines: number
  avgEngineHours: number
  fuelEfficiency: number
  activeAlerts: number
  engineHoursTrend: any
  fuelConsumption: any
  engineModelComparison: any
  temperatureMonitoring: any
}

const EnginePerformance: React.FC<EnginePerformanceProps> = ({ onNavigate }) => {
  const [data, setData] = useState<EngineData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    onNavigate('engine')
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const response = await fetch('/api/v1/engine/overview')
      const result = await response.json()
      setData(result)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching engine data:', error)
      setLoading(false)
    }
  }

  const lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  }

  const barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
  }

  const tempMonitoringOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: {
          display: true,
          text: 'Temperature (°F)'
        }
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        grid: {
          drawOnChartArea: false,
        },
        title: {
          display: true,
          text: 'Pressure (PSI)'
        }
      },
    },
  }

  if (loading) {
    return <div className="loading">Loading engine performance data...</div>
  }

  if (!data) {
    return <div className="error">Failed to load data</div>
  }

  return (
    <div className="engine-performance">
      <div className="dashboard-header">
        <h2>Engine Performance Analytics</h2>
        <p>Real-time monitoring and analytics for Vermeer fleet engines</p>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">🔧</div>
          <div className="kpi-content">
            <h3>Total Engines</h3>
            <p className="kpi-value">{data.totalEngines}</p>
            <span className="kpi-label">Monitored Fleet</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">⏱️</div>
          <div className="kpi-content">
            <h3>Avg Engine Hours</h3>
            <p className="kpi-value">{data.avgEngineHours.toLocaleString()}</p>
            <span className="kpi-label">Hours Operated</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">⛽</div>
          <div className="kpi-content">
            <h3>Fuel Efficiency</h3>
            <p className="kpi-value">{data.fuelEfficiency}</p>
            <span className="kpi-label">Gallons/Hour</span>
          </div>
        </div>

        <div className="kpi-card alert">
          <div className="kpi-icon">🔔</div>
          <div className="kpi-content">
            <h3>Active Alerts</h3>
            <p className="kpi-value">{data.activeAlerts}</p>
            <span className="kpi-label">Requires Attention</span>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Engine Hours Trend (30 Days)</h3>
          <div className="chart-container">
            <Line data={data.engineHoursTrend} options={lineChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Fuel Consumption by Equipment Type</h3>
          <div className="chart-container">
            <Bar data={data.fuelConsumption} options={barChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Engine Model Performance Comparison</h3>
          <div className="chart-container">
            <Bar data={data.engineModelComparison} options={barChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Temperature & Pressure Monitoring (24 Hours)</h3>
          <div className="chart-container">
            <Line data={data.temperatureMonitoring} options={tempMonitoringOptions} />
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card positive">
            <span className="insight-icon">✓</span>
            <p>Fleet engine hours are tracking {((data.avgEngineHours / 2800) * 100 - 100).toFixed(1)}% above target</p>
          </div>
          <div className="insight-card neutral">
            <span className="insight-icon">ℹ</span>
            <p>Deutz and Kubota engines showing strong performance across all metrics</p>
          </div>
          <div className="insight-card warning">
            <span className="insight-icon">⚠</span>
            <p>{data.activeAlerts} engines require maintenance attention within 7 days</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnginePerformance

