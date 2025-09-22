from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    USER_TYPES = (
        ('resident', 'Residente'),
        ('guard', 'Guardia'),
        ('admin', 'Administrador'),
        ('maintenance', 'Mantenimiento'),
    )
    
    user_type = models.CharField(max_length=20, choices=USER_TYPES, default='resident')
    phone = models.CharField(max_length=15, blank=True)
    apartment_number = models.CharField(max_length=10, blank=True)
    tower = models.CharField(max_length=5, blank=True)
    is_active_resident = models.BooleanField(default=True)
    profile_image = models.ImageField(upload_to='profiles/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.username} - {self.get_user_type_display()}"

    @property
    def full_apartment(self):
        if self.tower and self.apartment_number:
            return f"Torre {self.tower} - Apto {self.apartment_number}"
        return self.apartment_number or "Sin asignar"
