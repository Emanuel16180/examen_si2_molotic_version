from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Visitor(models.Model):
    VISITOR_TYPES = (
        ('guest', 'Invitado'),
        ('delivery', 'Domicilio'),
        ('service', 'Servicio'),
        ('contractor', 'Contratista'),
    )
    
    STATUS_CHOICES = (
        ('pending', 'Pendiente'),
        ('authorized', 'Autorizado'),
        ('inside', 'Dentro'),
        ('exited', 'Salió'),
        ('denied', 'Denegado'),
    )

    # Datos del visitante
    full_name = models.CharField(max_length=200)
    document_number = models.CharField(max_length=20)
    document_type = models.CharField(max_length=10, default='CC')
    phone = models.CharField(max_length=15, blank=True)
    visitor_type = models.CharField(max_length=20, choices=VISITOR_TYPES, default='guest')
    
    # Datos de la visita
    apartment_number = models.CharField(max_length=10)
    tower = models.CharField(max_length=5, blank=True)
    resident = models.ForeignKey(User, on_delete=models.CASCADE, related_name='visitors')
    authorized_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name='authorized_visitors')
    
    # Control de acceso
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    entry_time = models.DateTimeField(auto_now_add=True)
    exit_time = models.DateTimeField(null=True, blank=True)
    observations = models.TextField(blank=True)
    
    # Archivos
    photo = models.ImageField(upload_to='visitors/photos/', blank=True, null=True)
    document_photo = models.ImageField(upload_to='visitors/documents/', blank=True, null=True)
    
    # OCR Data
    ocr_data = models.JSONField(blank=True, null=True)
    ocr_confidence = models.FloatField(default=0.0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.full_name} - {self.apartment_number}"

    @property
    def full_apartment(self):
        if self.tower:
            return f"Torre {self.tower} - Apto {self.apartment_number}"
        return f"Apto {self.apartment_number}"

class VehicleAccess(models.Model):
    visitor = models.ForeignKey(Visitor, on_delete=models.CASCADE, related_name='vehicles')
    license_plate = models.CharField(max_length=10)
    vehicle_type = models.CharField(max_length=50, default='Automóvil')
    brand = models.CharField(max_length=50, blank=True)
    model = models.CharField(max_length=50, blank=True)
    color = models.CharField(max_length=30, blank=True)
    authorized = models.BooleanField(default=False)
    entry_time = models.DateTimeField(auto_now_add=True)
    exit_time = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.license_plate} - {self.visitor.full_name}"
