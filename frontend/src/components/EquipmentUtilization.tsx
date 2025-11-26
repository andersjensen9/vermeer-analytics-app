import { useEffect, useState } from 'react'
import { Line, Pie, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js'
import './EquipmentUtilization.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

interface EquipmentUtilizationProps {
  onNavigate: (view: string) => void
}

interface UtilizationData {
  totalFleetSize: number
  activeEquipment: number
  avgUtilization: number
  idleTimePercentage: number
  utilizationTrend: any
  equipmentDistribution: any
  productiveVsIdle: any
  topPerformers: any
}

const EquipmentUtilization: React.FC<EquipmentUtilizationProps> = ({ onNavigate }) => {
  const [data, setData] = useState<UtilizationData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    onNavigate('utilization')
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const response = await fetch('/api/v1/utilization/overview')
      const result = await response.json()
      setData(result)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching utilization data:', error)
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
        beginAtZero: true,
        max: 100,
      },
    },
  }

  const pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
      },
      title: {
        display: false,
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
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
  }

  const performanceOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: 'y' as const,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
      },
    },
  }

  if (loading) {
    return <div className="loading">Loading equipment utilization data...</div>
  }

  if (!data) {
    return <div className="error">Failed to load data</div>
  }

  return (
    <div className="equipment-utilization">
      <div className="dashboard-header">
        <h2>Equipment Utilization Dashboard</h2>
        <p>Fleet utilization tracking and performance analytics</p>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">🚜</div>
          <div className="kpi-content">
            <h3>Total Fleet Size</h3>
            <p className="kpi-value">{data.totalFleetSize}</p>
            <span className="kpi-label">Equipment Units</span>
          </div>
        </div>

        <div className="kpi-card positive">
          <div className="kpi-icon">✓</div>
          <div className="kpi-content">
            <h3>Active Equipment</h3>
            <p className="kpi-value">{data.activeEquipment}</p>
            <span className="kpi-label">Currently Operating</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📊</div>
          <div className="kpi-content">
            <h3>Avg Utilization</h3>
            <p className="kpi-value">{data.avgUtilization}%</p>
            <span className="kpi-label">Fleet Average</span>
          </div>
        </div>

        <div className="kpi-card warning">
          <div className="kpi-icon">⏸️</div>
          <div className="kpi-content">
            <h3>Idle Time</h3>
            <p className="kpi-value">{data.idleTimePercentage}%</p>
            <span className="kpi-label">Opportunity for Improvement</span>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Daily Utilization Trend (30 Days)</h3>
          <div className="chart-container">
            <Line data={data.utilizationTrend} options={lineChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Equipment Type Distribution</h3>
          <div className="chart-container">
            <Pie data={data.equipmentDistribution} options={pieChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Productive vs Idle Hours by Type</h3>
          <div className="chart-container">
            <Bar data={data.productiveVsIdle} options={barChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Top Performing Equipment</h3>
          <div className="chart-container">
            <Bar data={data.topPerformers} options={performanceOptions} />
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card positive">
            <span className="insight-icon">✓</span>
            <p>HDD rigs showing excellent utilization at {((data.activeEquipment / data.totalFleetSize) * 100).toFixed(1)}% fleet activity</p>
          </div>
          <div className="insight-card neutral">
            <span className="insight-icon">ℹ</span>
            <p>Equipment distribution is well-balanced across categories</p>
          </div>
          <div className="insight-card warning">
            <span className="insight-icon">⚠</span>
            <p>Idle time at {data.idleTimePercentage}% - consider redeployment opportunities</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EquipmentUtilization

