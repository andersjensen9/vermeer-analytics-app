import { useEffect, useState } from 'react'
import { Bar, Pie, Line } from 'react-chartjs-2'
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
import './MaintenanceManagement.css'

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

interface MaintenanceManagementProps {
  onNavigate: (view: string) => void
}

interface MaintenanceData {
  upcomingService: number
  criticalAlerts: number
  completionRate: number
  avgDaysToService: number
  serviceIntervals: any
  alertSeverity: any
  maintenanceCosts: any
  partsReplacement: any
}

const MaintenanceManagement: React.FC<MaintenanceManagementProps> = ({ onNavigate }) => {
  const [data, setData] = useState<MaintenanceData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    onNavigate('maintenance')
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const response = await fetch('/api/v1/maintenance/overview')
      const result = await response.json()
      setData(result)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching maintenance data:', error)
      setLoading(false)
    }
  }

  const stackedBarOptions: ChartOptions<'bar'> = {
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
      },
    },
  }

  if (loading) {
    return <div className="loading">Loading maintenance data...</div>
  }

  if (!data) {
    return <div className="error">Failed to load data</div>
  }

  return (
    <div className="maintenance-management">
      <div className="dashboard-header">
        <h2>Maintenance Management</h2>
        <p>Service tracking, alerts, and maintenance analytics</p>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card warning">
          <div className="kpi-icon">📅</div>
          <div className="kpi-content">
            <h3>Upcoming Service</h3>
            <p className="kpi-value">{data.upcomingService}</p>
            <span className="kpi-label">Units Due Soon</span>
          </div>
        </div>

        <div className="kpi-card alert">
          <div className="kpi-icon">🚨</div>
          <div className="kpi-content">
            <h3>Critical Alerts</h3>
            <p className="kpi-value">{data.criticalAlerts}</p>
            <span className="kpi-label">Requires Immediate Action</span>
          </div>
        </div>

        <div className="kpi-card positive">
          <div className="kpi-icon">✓</div>
          <div className="kpi-content">
            <h3>Completion Rate</h3>
            <p className="kpi-value">{data.completionRate}%</p>
            <span className="kpi-label">On-Time Maintenance</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">⏱️</div>
          <div className="kpi-content">
            <h3>Avg Service Time</h3>
            <p className="kpi-value">{data.avgDaysToService}</p>
            <span className="kpi-label">Days to Complete</span>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Service Intervals by Equipment Type</h3>
          <div className="chart-container">
            <Bar data={data.serviceIntervals} options={stackedBarOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Alert Severity Distribution</h3>
          <div className="chart-container">
            <Pie data={data.alertSeverity} options={pieChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Maintenance Cost Breakdown</h3>
          <div className="chart-container">
            <Bar data={data.maintenanceCosts} options={barChartOptions} />
          </div>
        </div>

        <div className="chart-card">
          <h3>Parts Replacement Frequency (30 Days)</h3>
          <div className="chart-container">
            <Line data={data.partsReplacement} options={lineChartOptions} />
          </div>
        </div>
      </div>

      <div className="maintenance-schedule">
        <h3>Upcoming Maintenance Schedule</h3>
        <div className="schedule-table">
          <div className="schedule-header">
            <div>Equipment ID</div>
            <div>Type</div>
            <div>Service Due</div>
            <div>Status</div>
          </div>
          <div className="schedule-row critical">
            <div>HDD-032</div>
            <div>D24x40 S3</div>
            <div>Overdue 3 days</div>
            <div><span className="status-badge critical">Critical</span></div>
          </div>
          <div className="schedule-row warning">
            <div>CHIP-015</div>
            <div>BC1800XL</div>
            <div>Due in 2 days</div>
            <div><span className="status-badge warning">Due Soon</span></div>
          </div>
          <div className="schedule-row warning">
            <div>BAL-008</div>
            <div>605N</div>
            <div>Due in 5 days</div>
            <div><span className="status-badge warning">Due Soon</span></div>
          </div>
          <div className="schedule-row normal">
            <div>TRN-021</div>
            <div>T555III</div>
            <div>Due in 12 days</div>
            <div><span className="status-badge normal">Scheduled</span></div>
          </div>
          <div className="schedule-row normal">
            <div>GRN-007</div>
            <div>SC70TX</div>
            <div>Due in 18 days</div>
            <div><span className="status-badge normal">Scheduled</span></div>
          </div>
        </div>
      </div>

      <div className="insights-section">
        <h3>Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card positive">
            <span className="insight-icon">✓</span>
            <p>Maintenance completion rate of {data.completionRate}% exceeds industry standard</p>
          </div>
          <div className="insight-card warning">
            <span className="insight-icon">⚠</span>
            <p>{data.criticalAlerts} units require immediate maintenance attention</p>
          </div>
          <div className="insight-card neutral">
            <span className="insight-icon">ℹ</span>
            <p>Filter replacements trending higher - consider bulk ordering</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MaintenanceManagement

