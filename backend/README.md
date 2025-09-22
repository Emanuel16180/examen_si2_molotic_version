# Sistema de Gestión de Condominios - Backend

Backend desarrollado en Django REST Framework para el sistema de gestión de condominios.

## Características Principales

### 🔐 Autenticación y Usuarios
- Sistema de autenticación JWT
- Roles: Administrador, Guardia, Residente, Mantenimiento
- Gestión de perfiles de usuario

### 👥 Gestión de Visitantes
- Registro de visitantes con OCR automático
- Captura de fotos y documentos
- Control de acceso vehicular
- Estados: Pendiente, Autorizado, Dentro, Salió, Denegado

### 🚨 Sistema de Alertas
- Alertas automáticas por IA
- Notificaciones de acceso vehicular
- Alertas de visitantes
- Clasificación por prioridad (Crítica, Advertencia, Información)

### 📊 APIs Disponibles

#### Autenticación
- `POST /api/auth/login/` - Iniciar sesión
- `POST /api/auth/register/` - Registrar usuario
- `GET /api/auth/profile/` - Obtener perfil
- `PUT /api/auth/profile/update/` - Actualizar perfil

#### Visitantes
- `GET /api/visitors/` - Listar visitantes
- `POST /api/visitors/` - Crear visitante
- `POST /api/visitors/{id}/authorize_entry/` - Autorizar entrada
- `POST /api/visitors/{id}/mark_inside/` - Marcar como dentro
- `POST /api/visitors/{id}/mark_exit/` - Marcar salida
- `POST /api/visitors/process_ocr/` - Procesar OCR de documento
- `GET /api/visitors/active_visitors/` - Visitantes activos
- `GET /api/visitors/today_visitors/` - Visitantes de hoy

#### Alertas
- `GET /api/alerts/` - Listar alertas
- `POST /api/alerts/` - Crear alerta
- `PUT /api/alerts/{id}/acknowledge/` - Reconocer alerta
- `PUT /api/alerts/{id}/resolve/` - Resolver alerta

## Instalación y Configuración

### Requisitos
- Python 3.8+
- PostgreSQL (recomendado) o SQLite
- Redis (para Celery)
- Tesseract OCR

### Instalación

1. **Crear entorno virtual:**
\`\`\`bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# o
venv\Scripts\activate  # Windows
\`\`\`

2. **Instalar dependencias:**
\`\`\`bash
pip install -r requirements.txt
\`\`\`

3. **Configurar base de datos:**
\`\`\`bash
python manage.py makemigrations
python manage.py migrate
\`\`\`

4. **Crear datos iniciales:**
\`\`\`bash
python manage.py shell < scripts/seed_initial_data.py
\`\`\`

5. **Ejecutar servidor:**
\`\`\`bash
python manage.py runserver 0.0.0.0:8000
\`\`\`

### Variables de Entorno

Crear archivo `.env` en la raíz del proyecto:

\`\`\`env
SECRET_KEY=tu-clave-secreta-aqui
DEBUG=True
DATABASE_URL=postgresql://usuario:password@localhost:5432/condominio_db
REDIS_URL=redis://localhost:6379/0

# OCR Configuration
TESSERACT_CMD=/usr/bin/tesseract

# Email Configuration (opcional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=tu-email@gmail.com
EMAIL_HOST_PASSWORD=tu-password
\`\`\`

## Funcionalidades OCR

El sistema incluye procesamiento automático de documentos de identidad:

### Características OCR:
- Extracción automática de nombre y cédula
- Preprocesamiento de imagen para mejor precisión
- Cálculo de confianza del reconocimiento
- Soporte para cédulas colombianas

### Uso del OCR:
\`\`\`python
# Endpoint para procesar documento
POST /api/visitors/process_ocr/
Content-Type: multipart/form-data

{
    "document_image": [archivo_imagen]
}

# Respuesta
{
    "success": true,
    "extracted_data": {
        "document_number": "12345678",
        "full_name": "Juan Pérez García",
        "document_type": "CC"
    },
    "confidence": 0.85
}
\`\`\`

## Estructura del Proyecto

\`\`\`
backend/
├── condominio_backend/          # Configuración principal
├── apps/
│   ├── authentication/         # Autenticación y usuarios
│   ├── visitors/              # Gestión de visitantes
│   ├── alerts/                # Sistema de alertas
│   ├── payments/              # Pagos y cuotas
│   ├── reservations/          # Reservas de áreas
│   ├── communications/        # Comunicados
│   └── reports/               # Reportes
├── scripts/                   # Scripts de utilidad
├── media/                     # Archivos subidos
└── requirements.txt
\`\`\`

## Desarrollo

### Crear nueva app:
\`\`\`bash
python manage.py startapp nueva_app apps/nueva_app
\`\`\`

### Ejecutar tests:
\`\`\`bash
python manage.py test
\`\`\`

### Crear migraciones:
\`\`\`bash
python manage.py makemigrations
python manage.py migrate
\`\`\`

## Producción

Para despliegue en producción:

1. Configurar PostgreSQL
2. Configurar Redis para Celery
3. Configurar servidor web (Nginx + Gunicorn)
4. Configurar variables de entorno de producción
5. Ejecutar collectstatic para archivos estáticos

\`\`\`bash
python manage.py collectstatic
gunicorn condominio_backend.wsgi:application
