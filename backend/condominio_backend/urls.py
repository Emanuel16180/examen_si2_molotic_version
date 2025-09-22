"""
URL configuration for condominio_backend project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('apps.authentication.urls')),
    path('api/residents/', include('apps.residents.urls')),
    path('api/visitors/', include('apps.visitors.urls')),
    path('api/payments/', include('apps.payments.urls')),
    path('api/reservations/', include('apps.reservations.urls')),
    path('api/communications/', include('apps.communications.urls')),
    path('api/reports/', include('apps.reports.urls')),
    path('api/alerts/', include('apps.alerts.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
