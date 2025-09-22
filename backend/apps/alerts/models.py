from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Alert(models.Model):
    ALERT_TYPES = (
        ('visitor_entry', 'Ingreso de Visitante'),
        ('visitor_exit', 'Salida de Visitante'),
        ('visitor_authorized', 'Visitante Autorizado'),
        ('unauthorized_access', 'Acceso No Autorizado'),
        ('vehicle_detected', 'Vehículo Detectado'),
        ('ai_detection', 'Detección IA'),
        ('emergency', 'Emergencia'),
        ('maintenance', 'Mantenimiento'),
        ('payment_due', 'Pago Vencido'),
        ('system', 'Sistema'),
    )
    
    PRIORITY_CHOICES = (
        ('critical', 'Crítica'),
        ('warning', 'Advertencia'),
        ('info', 'Información'),
        ('resolved', 'Resuelta'),
    )
    
    STATUS_CHOICES = (
        ('active', 'Activa'),
        ('acknowledged', 'Reconocida'),
        ('resolved', 'Resuelta'),
        ('dismissed', 'Descartada'),
    )

    alert_type = models.CharField(max_length=30, choices=ALERT_TYPES)
    title = models.CharField(max_length=200)
    message = models.TextField()
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='info')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    
    # Metadatos adicionales (JSON)
    metadata = models.JSONField(blank=True, null=True)
    
    # Ubicación/contexto
    location = models.CharField(max_length=100, blank=True)
    apartment_number = models.CharField(max_length=10, blank=True)
    tower = models.CharField(max_length=5, blank=True)
    
    # Usuarios relacionados
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='created_alerts')
    assigned_to = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_alerts')
    acknowledged_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='acknowledged_alerts')
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    acknowledged_at = models.DateTimeField(null=True, blank=True)
    resolved_at = models.DateTimeField(null=True, blank=True)
    
    # Archivos adjuntos
    image = models.ImageField(upload_to='alerts/images/', blank=True, null=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['alert_type', 'status']),
            models.Index(fields=['priority', 'created_at']),
            models.Index(fields=['apartment_number', 'tower']),
        ]

    def __str__(self):
        return f"{self.get_priority_display()} - {self.title}"

    @property
    def full_apartment(self):
        if self.tower and self.apartment_number:
            return f"Torre {self.tower} - Apto {self.apartment_number}"
        return self.apartment_number or self.location or "General"

class AlertNotification(models.Model):
    alert = models.ForeignKey(Alert, on_delete=models.CASCADE, related_name='notifications')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    sent_at = models.DateTimeField(auto_now_add=True)
    read_at = models.DateTimeField(null=True, blank=True)
    notification_type = models.CharField(max_length=20, choices=[
        ('push', 'Push Notification'),
        ('email', 'Email'),
        ('sms', 'SMS'),
        ('in_app', 'In App'),
    ], default='in_app')
    
    class Meta:
        unique_together = ['alert', 'user', 'notification_type']
    
    def __str__(self):
        return f"{self.alert.title} -> {self.user.username}"

    @property
    def is_read(self):
        return self.read_at is not None
