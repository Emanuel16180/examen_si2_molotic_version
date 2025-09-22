#!/usr/bin/env python
"""
Script para poblar la base de datos con datos iniciales
Ejecutar con: python manage.py shell < scripts/seed_initial_data.py
"""

import os
import sys
import django
from datetime import datetime, timedelta
from django.utils import timezone

# Configurar Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'condominio_backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from apps.visitors.models import Visitor, VehicleAccess
from apps.alerts.models import Alert

User = get_user_model()

def create_initial_users():
    """Crear usuarios iniciales del sistema"""
    
    # Crear superusuario admin
    if not User.objects.filter(username='admin').exists():
        admin = User.objects.create_superuser(
            username='admin',
            email='admin@condominio.com',
            password='admin123',
            first_name='Administrador',
            last_name='Sistema',
            user_type='admin'
        )
        print(f"✓ Creado usuario administrador: {admin.username}")

    # Crear guardias
    guards_data = [
        {
            'username': 'guardia1',
            'email': 'guardia1@condominio.com',
            'password': 'guardia123',
            'first_name': 'Carlos',
            'last_name': 'Rodríguez',
            'user_type': 'guard',
            'phone': '3001234567'
        },
        {
            'username': 'guardia2',
            'email': 'guardia2@condominio.com',
            'password': 'guardia123',
            'first_name': 'María',
            'last_name': 'González',
            'user_type': 'guard',
            'phone': '3007654321'
        }
    ]
    
    for guard_data in guards_data:
        if not User.objects.filter(username=guard_data['username']).exists():
            guard = User.objects.create_user(**guard_data)
            print(f"✓ Creado guardia: {guard.get_full_name()}")

    # Crear residentes de ejemplo
    residents_data = [
        {
            'username': 'residente1',
            'email': 'residente1@email.com',
            'password': 'residente123',
            'first_name': 'Ana',
            'last_name': 'Martínez',
            'user_type': 'resident',
            'phone': '3009876543',
            'apartment_number': '101',
            'tower': 'A'
        },
        {
            'username': 'residente2',
            'email': 'residente2@email.com',
            'password': 'residente123',
            'first_name': 'Luis',
            'last_name': 'Pérez',
            'user_type': 'resident',
            'phone': '3005432109',
            'apartment_number': '205',
            'tower': 'B'
        },
        {
            'username': 'residente3',
            'email': 'residente3@email.com',
            'password': 'residente123',
            'first_name': 'Carmen',
            'last_name': 'López',
            'user_type': 'resident',
            'phone': '3001098765',
            'apartment_number': '302',
            'tower': 'A'
        }
    ]
    
    for resident_data in residents_data:
        if not User.objects.filter(username=resident_data['username']).exists():
            resident = User.objects.create_user(**resident_data)
            print(f"✓ Creado residente: {resident.get_full_name()} - {resident.full_apartment}")

def create_sample_visitors():
    """Crear visitantes de ejemplo"""
    
    guard = User.objects.filter(user_type='guard').first()
    residents = User.objects.filter(user_type='resident')
    
    if not guard or not residents.exists():
        print("⚠ No hay guardias o residentes para crear visitantes")
        return
    
    visitors_data = [
        {
            'full_name': 'Pedro Ramírez',
            'document_number': '12345678',
            'phone': '3002345678',
            'visitor_type': 'guest',
            'apartment_number': '101',
            'tower': 'A',
            'resident': residents.get(apartment_number='101'),
            'authorized_by': guard,
            'status': 'inside',
            'observations': 'Visita familiar'
        },
        {
            'full_name': 'Servicio Técnico ABC',
            'document_number': '87654321',
            'phone': '3008765432',
            'visitor_type': 'service',
            'apartment_number': '205',
            'tower': 'B',
            'resident': residents.get(apartment_number='205'),
            'authorized_by': guard,
            'status': 'authorized',
            'observations': 'Reparación de aire acondicionado'
        },
        {
            'full_name': 'Domicilio Express',
            'document_number': '11223344',
            'phone': '3001122334',
            'visitor_type': 'delivery',
            'apartment_number': '302',
            'tower': 'A',
            'resident': residents.get(apartment_number='302'),
            'authorized_by': guard,
            'status': 'exited',
            'observations': 'Entrega de paquete',
            'exit_time': timezone.now() - timedelta(hours=1)
        }
    ]
    
    for visitor_data in visitors_data:
        if not Visitor.objects.filter(document_number=visitor_data['document_number']).exists():
            visitor = Visitor.objects.create(**visitor_data)
            print(f"✓ Creado visitante: {visitor.full_name} - {visitor.status}")

def create_sample_alerts():
    """Crear alertas de ejemplo"""
    
    guard = User.objects.filter(user_type='guard').first()
    
    if not guard:
        print("⚠ No hay guardias para crear alertas")
        return
    
    alerts_data = [
        {
            'alert_type': 'visitor_entry',
            'title': 'Visitante Ingresó',
            'message': 'Pedro Ramírez ingresó al conjunto - Torre A - Apto 101',
            'priority': 'info',
            'status': 'resolved',
            'apartment_number': '101',
            'tower': 'A',
            'created_by': guard,
            'resolved_at': timezone.now() - timedelta(minutes=30)
        },
        {
            'alert_type': 'unauthorized_access',
            'title': 'Acceso No Autorizado Detectado',
            'message': 'Se detectó movimiento en área restringida - Parqueadero Sótano 2',
            'priority': 'warning',
            'status': 'acknowledged',
            'location': 'Parqueadero Sótano 2',
            'created_by': guard,
            'acknowledged_at': timezone.now() - timedelta(minutes=15),
            'acknowledged_by': guard
        },
        {
            'alert_type': 'vehicle_detected',
            'title': 'Vehículo No Autorizado',
            'message': 'Placa ABC123 detectada sin autorización en entrada principal',
            'priority': 'warning',
            'status': 'active',
            'location': 'Entrada Principal',
            'created_by': guard,
            'metadata': {'license_plate': 'ABC123', 'camera_id': 'CAM001'}
        },
        {
            'alert_type': 'ai_detection',
            'title': 'Detección IA - Comportamiento Sospechoso',
            'message': 'IA detectó persona merodeando en zona común por más de 10 minutos',
            'priority': 'critical',
            'status': 'active',
            'location': 'Zona Social',
            'created_by': guard,
            'metadata': {'confidence': 0.85, 'duration': 12}
        }
    ]
    
    for alert_data in alerts_data:
        alert = Alert.objects.create(**alert_data)
        print(f"✓ Creada alerta: {alert.title} - {alert.get_priority_display()}")

def main():
    """Función principal para ejecutar el seeding"""
    print("🚀 Iniciando población de datos iniciales...")
    
    try:
        create_initial_users()
        print()
        create_sample_visitors()
        print()
        create_sample_alerts()
        print()
        print("✅ Datos iniciales creados exitosamente!")
        print("\n📋 Credenciales de acceso:")
        print("👤 Admin: admin / admin123")
        print("🛡️ Guardia 1: guardia1 / guardia123")
        print("🛡️ Guardia 2: guardia2 / guardia123")
        print("🏠 Residente 1: residente1 / residente123")
        print("🏠 Residente 2: residente2 / residente123")
        print("🏠 Residente 3: residente3 / residente123")
        
    except Exception as e:
        print(f"❌ Error creando datos iniciales: {str(e)}")
        sys.exit(1)

if __name__ == '__main__':
    main()
