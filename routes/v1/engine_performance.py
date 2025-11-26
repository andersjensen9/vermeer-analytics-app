"""
Engine Performance API endpoints
"""
from fastapi import APIRouter
import random
from datetime import datetime, timedelta

router = APIRouter()

def generate_engine_hours_trend():
    """Generate engine hours trend over 30 days"""
    days = 30
    labels = [(datetime.now() - timedelta(days=days-i)).strftime('%m/%d') for i in range(days)]
    
    return {
        'labels': labels,
        'datasets': [
            {
                'label': 'Total Fleet Hours',
                'data': [round(2850 + random.uniform(-200, 300), 1) for _ in range(days)],
                'borderColor': 'rgb(34, 197, 94)',
                'backgroundColor': 'rgba(34, 197, 94, 0.1)',
                'tension': 0.4
            },
            {
                'label': 'Target Hours',
                'data': [2800 for _ in range(days)],
                'borderColor': 'rgb(250, 204, 21)',
                'backgroundColor': 'rgba(250, 204, 21, 0.1)',
                'borderDash': [5, 5],
                'tension': 0
            }
        ]
    }

def generate_fuel_consumption():
    """Generate fuel consumption by equipment type"""
    equipment_types = ['HDD Rigs', 'Chippers', 'Balers', 'Trenchers', 'Stump Grinders', 'Mowers']
    
    return {
        'labels': equipment_types,
        'datasets': [{
            'label': 'Fuel Consumption (gal/hr)',
            'data': [12.5, 8.2, 6.5, 9.8, 7.3, 5.5],
            'backgroundColor': [
                'rgba(34, 197, 94, 0.8)',
                'rgba(250, 204, 21, 0.8)',
                'rgba(59, 130, 246, 0.8)',
                'rgba(249, 115, 22, 0.8)',
                'rgba(168, 85, 247, 0.8)',
                'rgba(236, 72, 153, 0.8)'
            ]
        }]
    }

def generate_engine_model_comparison():
    """Generate engine model performance comparison"""
    return {
        'labels': ['Deutz D2.9', 'Cummins QSB4.5', 'Kubota V3800', 'Deutz D4.1', 'Cummins QSB6.7', 'Kubota V2403'],
        'datasets': [
            {
                'label': 'Hours Operated',
                'data': [3250, 2890, 3420, 2650, 2980, 3150],
                'backgroundColor': 'rgba(34, 197, 94, 0.8)'
            },
            {
                'label': 'Target Hours',
                'data': [3000, 3000, 3000, 3000, 3000, 3000],
                'backgroundColor': 'rgba(250, 204, 21, 0.4)'
            }
        ]
    }

def generate_temperature_monitoring():
    """Generate temperature and pressure monitoring"""
    hours = 24
    labels = [(datetime.now() - timedelta(hours=hours-i)).strftime('%H:00') for i in range(hours)]
    
    return {
        'labels': labels,
        'datasets': [
            {
                'label': 'Engine Temp (°F)',
                'data': [round(180 + random.uniform(-10, 15), 1) for _ in range(hours)],
                'borderColor': 'rgb(239, 68, 68)',
                'backgroundColor': 'rgba(239, 68, 68, 0.1)',
                'tension': 0.4,
                'yAxisID': 'y'
            },
            {
                'label': 'Oil Pressure (PSI)',
                'data': [round(45 + random.uniform(-5, 5), 1) for _ in range(hours)],
                'borderColor': 'rgb(59, 130, 246)',
                'backgroundColor': 'rgba(59, 130, 246, 0.1)',
                'tension': 0.4,
                'yAxisID': 'y1'
            }
        ]
    }

@router.get("/engine/overview")
async def get_engine_overview():
    """Get engine performance overview data"""
    return {
        'totalEngines': 147,
        'avgEngineHours': 2847,
        'fuelEfficiency': 8.4,
        'activeAlerts': 12,
        'engineHoursTrend': generate_engine_hours_trend(),
        'fuelConsumption': generate_fuel_consumption(),
        'engineModelComparison': generate_engine_model_comparison(),
        'temperatureMonitoring': generate_temperature_monitoring()
    }

