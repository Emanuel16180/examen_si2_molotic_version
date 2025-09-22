from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from django.utils import timezone
from .models import Visitor, VehicleAccess
from .serializers import VisitorSerializer, VisitorCreateSerializer, OCRProcessSerializer
from .utils import process_document_ocr

class VisitorViewSet(viewsets.ModelViewSet):
    queryset = Visitor.objects.all()
    serializer_class = VisitorSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['status', 'visitor_type', 'apartment_number', 'tower']
    search_fields = ['full_name', 'document_number', 'apartment_number']
    ordering_fields = ['created_at', 'entry_time']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.action == 'create':
            return VisitorCreateSerializer
        return VisitorSerializer

    def perform_create(self, serializer):
        serializer.save(authorized_by=self.request.user)

    @action(detail=True, methods=['post'])
    def authorize_entry(self, request, pk=None):
        visitor = self.get_object()
        visitor.status = 'authorized'
        visitor.save()
        
        # Crear alerta de visitante autorizado
        from apps.alerts.models import Alert
        Alert.objects.create(
            alert_type='visitor_authorized',
            title=f'Visitante Autorizado',
            message=f'{visitor.full_name} ha sido autorizado para ingresar a {visitor.full_apartment}',
            priority='info',
            created_by=request.user,
            metadata={'visitor_id': visitor.id}
        )
        
        return Response({'status': 'Visitante autorizado'})

    @action(detail=True, methods=['post'])
    def mark_inside(self, request, pk=None):
        visitor = self.get_object()
        visitor.status = 'inside'
        visitor.save()
        
        # Crear alerta de ingreso
        from apps.alerts.models import Alert
        Alert.objects.create(
            alert_type='visitor_entry',
            title=f'Visitante Ingresó',
            message=f'{visitor.full_name} ingresó al conjunto - {visitor.full_apartment}',
            priority='info',
            created_by=request.user,
            metadata={'visitor_id': visitor.id}
        )
        
        return Response({'status': 'Visitante marcado como dentro'})

    @action(detail=True, methods=['post'])
    def mark_exit(self, request, pk=None):
        visitor = self.get_object()
        visitor.status = 'exited'
        visitor.exit_time = timezone.now()
        visitor.save()
        
        # Crear alerta de salida
        from apps.alerts.models import Alert
        Alert.objects.create(
            alert_type='visitor_exit',
            title=f'Visitante Salió',
            message=f'{visitor.full_name} salió del conjunto - {visitor.full_apartment}',
            priority='info',
            created_by=request.user,
            metadata={'visitor_id': visitor.id}
        )
        
        return Response({'status': 'Visitante marcado como salió'})

    @action(detail=False, methods=['post'])
    def process_ocr(self, request):
        serializer = OCRProcessSerializer(data=request.data)
        if serializer.is_valid():
            document_image = serializer.validated_data['document_image']
            
            try:
                ocr_result = process_document_ocr(document_image)
                return Response(ocr_result)
            except Exception as e:
                return Response(
                    {'error': f'Error procesando OCR: {str(e)}'}, 
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'])
    def active_visitors(self, request):
        active_visitors = self.queryset.filter(status__in=['authorized', 'inside'])
        serializer = self.get_serializer(active_visitors, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def today_visitors(self, request):
        today = timezone.now().date()
        today_visitors = self.queryset.filter(created_at__date=today)
        serializer = self.get_serializer(today_visitors, many=True)
        return Response(serializer.data)
