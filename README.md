# Vermeer Fleet Analytics

Comprehensive telematics and analytics application for Vermeer Corporation's equipment fleet, built on React + FastAPI with real-time monitoring capabilities.

## Overview

This application provides real-time analytics for:
- **Engine Performance** - Engine monitoring, fuel efficiency, temperature and pressure tracking
- **Equipment Utilization** - Fleet utilization tracking, productive vs idle time analysis
- **Maintenance Management** - Service interval tracking, maintenance alerts, cost analysis

## Quick Start

### Prerequisites
- Python 3.8+
- Node.js 18+
- npm

### Installation

```bash
# Install Python dependencies
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Install frontend dependencies
cd frontend
npm install
```

### Running the Application

#### Option 1: Using the start script (Recommended)
```bash
chmod +x start.sh
./start.sh
```

#### Option 2: Manual start
```bash
# Build frontend
cd frontend
npm run build
cd ..

# Start backend server on port 8080
python run_app.py
```

Visit http://localhost:8080 to access the application.

## Architecture

### Frontend
- React 18 with TypeScript
- React Router for navigation
- Chart.js for visualizations
- Vite for build tooling

### Backend
- FastAPI for REST API
- Uvicorn ASGI server
- Sample telematics data generation for demos

### Modules
Each module provides:
1. **Real-time KPIs** - Key performance metrics at a glance
2. **Interactive Charts** - Visual analytics with Chart.js
3. **Insights** - AI-powered recommendations and alerts

## API Endpoints

- `GET /api/hello` - Health check
- `GET /api/v1/engine/overview` - Engine performance data
- `GET /api/v1/utilization/overview` - Equipment utilization data
- `GET /api/v1/maintenance/overview` - Maintenance management data

## Equipment Types Supported

- **HDD Rigs** - Horizontal Directional Drilling equipment (D24x40 S3, etc.)
- **Chippers** - Wood chippers (BC1800XL, etc.)
- **Balers** - Hay and forage balers (605N, etc.)
- **Trenchers** - Trenching equipment (T555III, etc.)
- **Stump Grinders** - Tree care equipment (SC70TX, etc.)
- **Mowers** - Industrial mowers and cutters

## Engine Models Monitored

- Deutz D2.9, D4.1
- Cummins QSB4.5, QSB6.7
- Kubota V2403, V3800

## Development

```bash
# Run frontend in dev mode
cd frontend
npm run dev

# In another terminal, run backend
python run_app.py
```

The frontend dev server will proxy API requests to the backend on port 8080.

## Project Structure

```
vermeer-analytics/
├── run_app.py                 # FastAPI application server
├── requirements.txt           # Python dependencies
├── start.sh                   # Convenience start script
├── routes/v1/                 # API endpoints
│   ├── engine_performance.py
│   ├── equipment_utilization.py
│   └── maintenance_management.py
├── backend/static/            # Built frontend assets
└── frontend/                  # React application
    ├── src/
    │   ├── App.tsx
    │   ├── components/
    │   │   ├── HomePage.tsx
    │   │   ├── EnginePerformance.tsx
    │   │   ├── EquipmentUtilization.tsx
    │   │   └── MaintenanceManagement.tsx
    │   └── main.tsx
    ├── package.json
    └── vite.config.ts
```

## Features

### Engine Performance Analytics
- Real-time engine hours tracking across fleet
- Fuel consumption monitoring by equipment type
- Engine model performance comparison
- Temperature and pressure monitoring with dual-axis charts
- Active maintenance alerts

### Equipment Utilization Dashboard
- Fleet-wide utilization metrics
- Equipment type distribution analysis
- Productive vs idle time tracking
- Top performer identification
- Utilization trend analysis

### Maintenance Management
- Service interval tracking by equipment type
- Alert severity distribution
- Maintenance cost breakdown
- Parts replacement frequency tracking
- Upcoming maintenance schedule
- On-time completion rate monitoring

## Sample Data

The application includes built-in sample data generators that simulate:
- 147 pieces of equipment across multiple categories
- 30 days of historical telematics data
- Real-time engine performance metrics
- Maintenance schedules and alerts
- Cost and utilization analytics

## Technology Stack

**Frontend:**
- React 18.2.0
- TypeScript 5.2.2
- React Router 6.20.0
- Chart.js 4.4.0
- Vite 5.0.8

**Backend:**
- FastAPI 0.121.2
- Uvicorn 0.38.0
- Python 3.8+

## Production Deployment

For Databricks Apps deployment, follow the standard deployment pattern:
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the application directory with the built assets
3. Ensure Python dependencies are installed in the deployment environment

## Customization

### Adding New Equipment Types
Edit `routes/v1/equipment_utilization.py` to add new equipment categories in the data generators.

### Customizing Charts
Modify chart configurations in the component files (`src/components/*.tsx`) to adjust colors, scales, and display options.

### Branding
Vermeer brand colors are defined in `frontend/src/index.css`:
- Green: `#22c55e` (primary)
- Yellow: `#facc15` (accent)

---

Built for Vermeer Corporation's Fleet Management and Telematics Operations.

