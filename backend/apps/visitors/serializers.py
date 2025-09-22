from rest_framework import serializers
from .models import Visitor, VehicleAccess

class VehicleAccessSerializer(serializers.ModelSerializer):
    class Meta:
        model = VehicleAccess
        fields = '__all__'

class VisitorSerializer(serializers.ModelSerializer):
    vehicles = VehicleAccessSerializer(many=True, read_only=True)
    authorized_by_name = serializers.CharField(source='authorized_by.get_full_name', read_only=True)
    resident_name = serializers.CharField(source='resident.get_full_name', read_only=True)
    full_apartment = serializers.ReadOnlyField()
    
    class Meta:
        model = Visitor
        fields = '__all__'
        read_only_fields = ('authorized_by', 'entry_time', 'created_at', 'updated_at')

class VisitorCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Visitor
        fields = ('full_name', 'document_number', 'document_type', 'phone', 
                 'visitor_type', 'apartment_number', 'tower', 'resident', 
                 'observations', 'photo', 'document_photo', 'ocr_data', 'ocr_confidence')

class OCRProcessSerializer(serializers.Serializer):
    document_image = serializers.ImageField()
    
    def validate_document_image(self, value):
        # Validar que sea una imagen
        if not value.content_type.startswith('image/'):
            raise serializers.ValidationError('El archivo debe ser una imagen')
        
        # Validar tamaño (máximo 5MB)
        if value.size > 5 * 1024 * 1024:
            raise serializers.ValidationError('La imagen no puede ser mayor a 5MB')
        
        return value
