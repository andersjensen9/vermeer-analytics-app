"""
Maintenance Management API endpoints
"""
from fastapi import APIRouter
import random
from datetime import datetime, timedelta

router = APIRouter()

def generate_service_intervals():
    """Generate service intervals by equipment type"""
    return {
        'labels': ['HDD Rigs', 'Chippers', 'Balers', 'Trenchers', 'Grinders', 'Mowers'],
        'datasets': [
            {
                'label': 'Due Now',
                'data': [5, 3, 2, 4, 1, 2],
                'backgroundColor': 'rgba(239, 68, 68, 0.8)'
            },
            {
                'label': 'Due < 30 Days',
                'data': [8, 6, 7, 5, 4, 3],
                'backgroundColor': 'rgba(250, 204, 21, 0.8)'
            },
            {
                'label': 'On Schedule',
                'data': [19, 19, 15, 9, 10, 7],
                'backgroundColor': 'rgba(34, 197, 94, 0.8)'
            }
        ]
    }

def generate_alert_severity():
    """Generate alert severity distribution"""
    return {
        'labels': ['Critical', 'High', 'Medium', 'Low', 'Info'],
        'datasets': [{
            'label': 'Alert Count',
            'data': [3, 9, 18, 24, 15],
            'backgroundColor': [
                'rgba(239, 68, 68, 0.8)',
                'rgba(249, 115, 22, 0.8)',
                'rgba(250, 204, 21, 0.8)',
                'rgba(59, 130, 246, 0.8)',
                'rgba(34, 197, 94, 0.8)'
            ]
        }]
    }

def generate_maintenance_costs():
    """Generate maintenance cost breakdown"""
    return {
        'labels': ['Engine Service', 'Hydraulics', 'Electrical', 'Drivetrain', 'Wear Parts', 'Inspections', 'Other'],
        'datasets': [{
            'label': 'Cost ($1000s)',
            'data': [85, 62, 45, 58, 92, 28, 35],
            'backgroundColor': [
                'rgba(34, 197, 94, 0.8)',
                'rgba(250, 204, 21, 0.8)',
                'rgba(59, 130, 246, 0.8)',
                'rgba(249, 115, 22, 0.8)',
                'rgba(168, 85, 247, 0.8)',
                'rgba(236, 72, 153, 0.8)',
                'rgba(107, 114, 128, 0.8)'
            ]
        }]
    }

def generate_parts_replacement():
    """Generate parts replacement frequency"""
    days = 30
    labels = [(datetime.now() - timedelta(days=days-i)).strftime('%m/%d') for i in range(days)]
    
    return {
        'labels': labels,
        'datasets': [
            {
                'label': 'Filters',
                'data': [random.randint(2, 8) for _ in range(days)],
                'borderColor': 'rgb(34, 197, 94)',
                'backgroundColor': 'rgba(34, 197, 94, 0.1)',
                'tension': 0.4
            },
            {
                'label': 'Belts/Hoses',
                'data': [random.randint(1, 5) for _ in range(days)],
                'borderColor': 'rgb(250, 204, 21)',
                'backgroundColor': 'rgba(250, 204, 21, 0.1)',
                'tension': 0.4
            },
            {
                'label': 'Hydraulic Components',
                'data': [random.randint(0, 3) for _ in range(days)],
                'borderColor': 'rgb(59, 130, 246)',
                'backgroundColor': 'rgba(59, 130, 246, 0.1)',
                'tension': 0.4
            }
        ]
    }

@router.get("/maintenance/overview")
async def get_maintenance_overview():
    """Get maintenance management overview data"""
    return {
        'upcomingService': 33,
        'criticalAlerts': 12,
        'completionRate': 94.5,
        'avgDaysToService': 3.2,
        'serviceIntervals': generate_service_intervals(),
        'alertSeverity': generate_alert_severity(),
        'maintenanceCosts': generate_maintenance_costs(),
        'partsReplacement': generate_parts_replacement()
    }

