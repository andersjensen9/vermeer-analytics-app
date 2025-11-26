"""
Equipment Utilization API endpoints
"""
from fastapi import APIRouter
import random
from datetime import datetime, timedelta

router = APIRouter()

def generate_utilization_trend():
    """Generate daily utilization trend"""
    days = 30
    labels = [(datetime.now() - timedelta(days=days-i)).strftime('%m/%d') for i in range(days)]
    
    return {
        'labels': labels,
        'datasets': [
            {
                'label': 'Fleet Utilization %',
                'data': [round(75 + random.uniform(-10, 15), 1) for _ in range(days)],
                'borderColor': 'rgb(34, 197, 94)',
                'backgroundColor': 'rgba(34, 197, 94, 0.1)',
                'tension': 0.4
            },
            {
                'label': 'Target %',
                'data': [80 for _ in range(days)],
                'borderColor': 'rgb(250, 204, 21)',
                'backgroundColor': 'rgba(250, 204, 21, 0.1)',
                'borderDash': [5, 5],
                'tension': 0
            }
        ]
    }

def generate_equipment_distribution():
    """Generate equipment type distribution"""
    return {
        'labels': ['HDD Rigs', 'Chippers', 'Balers', 'Trenchers', 'Stump Grinders', 'Mowers', 'Other'],
        'datasets': [{
            'label': 'Equipment Count',
            'data': [32, 28, 24, 18, 15, 12, 18],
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

def generate_productive_vs_idle():
    """Generate productive vs idle hours comparison"""
    equipment_types = ['HDD Rigs', 'Chippers', 'Balers', 'Trenchers', 'Grinders', 'Mowers']
    
    return {
        'labels': equipment_types,
        'datasets': [
            {
                'label': 'Productive Hours',
                'data': [245, 198, 176, 165, 142, 128],
                'backgroundColor': 'rgba(34, 197, 94, 0.8)'
            },
            {
                'label': 'Idle Hours',
                'data': [35, 42, 38, 45, 28, 32],
                'backgroundColor': 'rgba(239, 68, 68, 0.8)'
            }
        ]
    }

def generate_top_performers():
    """Generate top performing equipment by category"""
    return {
        'labels': ['D24x40 S3', 'BC1800XL', '605N', 'T555III', 'SC70TX', 'M800F'],
        'datasets': [{
            'label': 'Utilization %',
            'data': [94, 91, 88, 86, 85, 82],
            'backgroundColor': [
                'rgba(34, 197, 94, 0.9)',
                'rgba(34, 197, 94, 0.8)',
                'rgba(34, 197, 94, 0.7)',
                'rgba(250, 204, 21, 0.8)',
                'rgba(250, 204, 21, 0.7)',
                'rgba(250, 204, 21, 0.6)'
            ]
        }]
    }

@router.get("/utilization/overview")
async def get_utilization_overview():
    """Get equipment utilization overview data"""
    return {
        'totalFleetSize': 147,
        'activeEquipment': 132,
        'avgUtilization': 78.5,
        'idleTimePercentage': 14.2,
        'utilizationTrend': generate_utilization_trend(),
        'equipmentDistribution': generate_equipment_distribution(),
        'productiveVsIdle': generate_productive_vs_idle(),
        'topPerformers': generate_top_performers()
    }

