-- Script para crear el esquema inicial de la base de datos
-- Este script se ejecuta automáticamente al hacer las migraciones

-- Crear extensiones necesarias (PostgreSQL)
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Índices adicionales para optimizar consultas
CREATE INDEX IF NOT EXISTS idx_visitors_status_created ON visitors_visitor(status, created_at);
CREATE INDEX IF NOT EXISTS idx_visitors_apartment ON visitors_visitor(apartment_number, tower);
CREATE INDEX IF NOT EXISTS idx_alerts_priority_status ON alerts_alert(priority, status, created_at);
CREATE INDEX IF NOT EXISTS idx_alerts_type_created ON alerts_alert(alert_type, created_at);

-- Vistas útiles para reportes
CREATE OR REPLACE VIEW visitor_stats AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_visitors,
    COUNT(CASE WHEN status = 'authorized' THEN 1 END) as authorized,
    COUNT(CASE WHEN status = 'inside' THEN 1 END) as inside,
    COUNT(CASE WHEN status = 'exited' THEN 1 END) as exited,
    COUNT(CASE WHEN visitor_type = 'guest' THEN 1 END) as guests,
    COUNT(CASE WHEN visitor_type = 'delivery' THEN 1 END) as deliveries,
    COUNT(CASE WHEN visitor_type = 'service' THEN 1 END) as services
FROM visitors_visitor 
GROUP BY DATE(created_at)
ORDER BY date DESC;

CREATE OR REPLACE VIEW alert_summary AS
SELECT 
    alert_type,
    priority,
    COUNT(*) as total_alerts,
    COUNT(CASE WHEN status = 'active' THEN 1 END) as active_alerts,
    COUNT(CASE WHEN status = 'resolved' THEN 1 END) as resolved_alerts,
    AVG(EXTRACT(EPOCH FROM (resolved_at - created_at))/3600) as avg_resolution_hours
FROM alerts_alert 
WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY alert_type, priority
ORDER BY total_alerts DESC;
