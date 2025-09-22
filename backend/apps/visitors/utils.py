import cv2
import numpy as np
import pytesseract
from PIL import Image
import re
from django.core.files.uploadedfile import InMemoryUploadedFile
import io

def process_document_ocr(image_file):
    """
    Procesa una imagen de documento usando OCR para extraer información
    """
    try:
        # Convertir el archivo de imagen a formato PIL
        image = Image.open(image_file)
        
        # Convertir a array numpy para OpenCV
        opencv_image = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
        
        # Preprocesar la imagen para mejorar OCR
        processed_image = preprocess_image(opencv_image)
        
        # Aplicar OCR
        text = pytesseract.image_to_string(processed_image, lang='spa')
        
        # Extraer información específica del documento
        extracted_data = extract_document_info(text)
        
        return {
            'success': True,
            'raw_text': text,
            'extracted_data': extracted_data,
            'confidence': calculate_confidence(extracted_data)
        }
        
    except Exception as e:
        return {
            'success': False,
            'error': str(e),
            'extracted_data': {},
            'confidence': 0.0
        }

def preprocess_image(image):
    """
    Preprocesa la imagen para mejorar la precisión del OCR
    """
    # Convertir a escala de grises
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    
    # Aplicar filtro bilateral para reducir ruido
    denoised = cv2.bilateralFilter(gray, 9, 75, 75)
    
    # Mejorar contraste usando CLAHE
    clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8,8))
    enhanced = clahe.apply(denoised)
    
    # Aplicar threshold adaptativo
    thresh = cv2.adaptiveThreshold(
        enhanced, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 11, 2
    )
    
    # Operaciones morfológicas para limpiar la imagen
    kernel = np.ones((1,1), np.uint8)
    cleaned = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel)
    
    return cleaned

def extract_document_info(text):
    """
    Extrae información específica del texto OCR de un documento de identidad
    """
    extracted = {
        'document_number': '',
        'full_name': '',
        'document_type': 'CC',
        'birth_date': '',
        'gender': '',
        'blood_type': ''
    }
    
    # Limpiar el texto
    text = text.replace('\n', ' ').replace('\r', ' ')
    text = re.sub(r'\s+', ' ', text).strip()
    
    # Patrones para extraer información
    patterns = {
        'document_number': [
            r'(?:No\.?\s*|Número\s*|CC\s*|C\.C\.\s*)(\d{6,12})',
            r'(\d{8,12})',  # Fallback para números largos
        ],
        'full_name': [
            r'(?:NOMBRES?\s*Y?\s*APELLIDOS?\s*:?\s*)([A-ZÁÉÍÓÚÑ\s]{10,50})',
            r'(?:NOMBRE\s*:?\s*)([A-ZÁÉÍÓÚÑ\s]{10,50})',
        ],
        'birth_date': [
            r'(?:NACIMIENTO\s*:?\s*)(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4})',
            r'(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4})',
        ],
        'gender': [
            r'(?:SEXO\s*:?\s*)(M|F|MASCULINO|FEMENINO)',
        ],
        'blood_type': [
            r'(?:RH\s*:?\s*)([ABO]+[+-]?)',
            r'(?:SANGRE\s*:?\s*)([ABO]+[+-]?)',
        ]
    }
    
    # Aplicar patrones
    for field, field_patterns in patterns.items():
        for pattern in field_patterns:
            match = re.search(pattern, text.upper())
            if match:
                value = match.group(1).strip()
                if field == 'full_name':
                    # Limpiar y formatear nombre
                    value = clean_name(value)
                elif field == 'gender':
                    # Normalizar género
                    value = 'M' if value.startswith('M') else 'F'
                
                extracted[field] = value
                break
    
    return extracted

def clean_name(name):
    """
    Limpia y formatea el nombre extraído
    """
    # Remover caracteres especiales y números
    name = re.sub(r'[^A-ZÁÉÍÓÚÑ\s]', '', name)
    
    # Remover palabras comunes que no son nombres
    stop_words = ['CEDULA', 'CIUDADANIA', 'REPUBLICA', 'COLOMBIA', 'DOCUMENTO', 'IDENTIDAD']
    words = name.split()
    filtered_words = [word for word in words if word not in stop_words and len(word) > 1]
    
    # Capitalizar correctamente
    formatted_name = ' '.join([word.capitalize() for word in filtered_words])
    
    return formatted_name

def calculate_confidence(extracted_data):
    """
    Calcula un puntaje de confianza basado en los datos extraídos
    """
    confidence = 0.0
    total_fields = len(extracted_data)
    
    for field, value in extracted_data.items():
        if value and value.strip():
            if field == 'document_number' and len(value) >= 6:
                confidence += 0.4  # Número de documento es crítico
            elif field == 'full_name' and len(value) >= 5:
                confidence += 0.3  # Nombre es muy importante
            elif field in ['birth_date', 'gender']:
                confidence += 0.15  # Campos adicionales
            else:
                confidence += 0.1
    
    return min(confidence, 1.0)  # Máximo 1.0
