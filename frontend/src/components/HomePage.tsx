import { useNavigate } from 'react-router-dom'
import './HomePage.css'

interface ModuleTile {
  icon: string
  title: string
  description: string
  view: string
  status: 'available' | 'new' | 'coming-soon' | 'planned'
  category: string
}

interface HomePageProps {
  onNavigate: (view: string) => void
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const navigate = useNavigate()

  const modules: ModuleTile[] = [
    // Engine & Performance
    {
      icon: '⚙️',
      title: 'Engine Performance Analytics',
      description: 'Real-time engine monitoring, fuel efficiency tracking, temperature and pressure analysis across all fleet engines.',
      view: 'engine',
      status: 'available',
      category: 'Engine & Performance'
    },
    {
      icon: '🔋',
      title: 'Power Systems Monitoring',
      description: 'Battery health, electrical system diagnostics, and power consumption analytics for hybrid and diesel systems.',
      view: 'power-systems',
      status: 'planned',
      category: 'Engine & Performance'
    },
    {
      icon: '⛽',
      title: 'Fuel Management',
      description: 'Fuel consumption optimization, tank monitoring, refueling analytics, and cost tracking by equipment and job site.',
      view: 'fuel',
      status: 'planned',
      category: 'Engine & Performance'
    },

    // Operations & Utilization
    {
      icon: '📊',
      title: 'Equipment Utilization Dashboard',
      description: 'Fleet utilization tracking, productive vs idle time analysis, and equipment performance by category and model.',
      view: 'utilization',
      status: 'available',
      category: 'Operations & Utilization'
    },
    {
      icon: '🗺️',
      title: 'GPS & Location Tracking',
      description: 'Real-time fleet location, geofencing alerts, route optimization, and equipment movement history.',
      view: 'gps',
      status: 'planned',
      category: 'Operations & Utilization'
    },
    {
      icon: '⏱️',
      title: 'Operator Performance',
      description: 'Operator efficiency metrics, skill assessment, training needs identification, and safety compliance tracking.',
      view: 'operator',
      status: 'planned',
      category: 'Operations & Utilization'
    },
    {
      icon: '📈',
      title: 'Job Site Analytics',
      description: 'Project-level performance tracking, multi-equipment coordination, timeline analysis, and productivity metrics.',
      view: 'jobsite',
      status: 'planned',
      category: 'Operations & Utilization'
    },

    // Maintenance & Service
    {
      icon: '🔧',
      title: 'Maintenance Management',
      description: 'Service interval tracking, maintenance alerts, completion rates, parts inventory, and cost breakdown analysis.',
      view: 'maintenance',
      status: 'available',
      category: 'Maintenance & Service'
    },
    {
      icon: '🔔',
      title: 'Predictive Maintenance',
      description: 'AI-powered failure prediction, component wear analysis, optimal service scheduling, and downtime prevention.',
      view: 'predictive',
      status: 'planned',
      category: 'Maintenance & Service'
    },
    {
      icon: '📦',
      title: 'Parts & Inventory',
      description: 'Parts usage tracking, inventory optimization, supplier management, and procurement analytics.',
      view: 'parts',
      status: 'planned',
      category: 'Maintenance & Service'
    },
    {
      icon: '🛠️',
      title: 'Warranty & Recalls',
      description: 'Warranty claim tracking, recall management, service history documentation, and compliance reporting.',
      view: 'warranty',
      status: 'planned',
      category: 'Maintenance & Service'
    },

    // Fleet & Logistics
    {
      icon: '🚛',
      title: 'Fleet Management',
      description: 'Asset lifecycle tracking, acquisition planning, depreciation analysis, and fleet optimization recommendations.',
      view: 'fleet',
      status: 'planned',
      category: 'Fleet & Logistics'
    },
    {
      icon: '📋',
      title: 'Compliance & Documentation',
      description: 'Regulatory compliance tracking, inspection records, certification management, and audit trail reporting.',
      view: 'compliance',
      status: 'planned',
      category: 'Fleet & Logistics'
    }
  ]

  const categories = [
    'Engine & Performance',
    'Operations & Utilization',
    'Maintenance & Service',
    'Fleet & Logistics'
  ]

  const handleTileClick = (module: ModuleTile) => {
    if (module.status === 'available') {
      onNavigate(module.view)
      navigate(`/${module.view}`)
    }
  }

  const getStatusBadge = (status: string) => {
    const badges = {
      'available': { text: 'Available', class: 'status-available' },
      'new': { text: 'New', class: 'status-new' },
      'coming-soon': { text: 'Coming Soon', class: 'status-coming-soon' },
      'planned': { text: 'Planned', class: 'status-planned' }
    }
    return badges[status as keyof typeof badges] || badges['planned']
  }

  return (
    <div className="home-page">
      <div className="welcome-section">
        <h2>Welcome to Vermeer Analytics</h2>
        <p>
          Comprehensive telematics and analytics platform for Vermeer equipment fleet management.
          Monitor engine performance, track utilization, and optimize maintenance across your entire fleet
          of HDD rigs, chippers, balers, trenchers, and more.
        </p>
      </div>

      {categories.map(category => {
        const categoryModules = modules.filter(m => m.category === category)
        
        return (
          <div key={category} className="category-section">
            <h3 className="category-title">{category}</h3>
            <div className="modules-grid">
              {categoryModules.map(module => {
                const badge = getStatusBadge(module.status)
                
                return (
                  <div
                    key={module.view}
                    className={`module-tile ${module.status} ${module.status === 'available' ? 'clickable' : ''}`}
                    onClick={() => handleTileClick(module)}
                  >
                    <div className="module-icon">{module.icon}</div>
                    <div className="module-content">
                      <div className="module-header">
                        <h4 className="module-title">{module.title}</h4>
                        <span className={`status-badge ${badge.class}`}>
                          {badge.text}
                        </span>
                      </div>
                      <p className="module-description">{module.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}

      <div className="roadmap-note">
        <p>
          💡 <strong>Roadmap:</strong> Additional modules are planned for future releases. 
          Available modules are fully functional with telematics data for demonstration purposes.
        </p>
      </div>
    </div>
  )
}

export default HomePage

