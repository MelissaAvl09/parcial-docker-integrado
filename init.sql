-- Script de inicialización de base de datos
CREATE TABLE IF NOT EXISTS estudiantes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    codigo VARCHAR(20) UNIQUE NOT NULL,
    expediente VARCHAR(20) NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar datos iniciales
INSERT INTO estudiantes (nombre, codigo, expediente) 
VALUES ('Melissa Aymee Alvarado Polanco', 'AP22-I04-001', '25662')
ON CONFLICT (codigo) DO NOTHING;

INSERT INTO estudiantes (nombre, codigo, expediente) 
VALUES ('Estudiante Prueba 1', 'AP22-I04-002', '25663')
ON CONFLICT (codigo) DO NOTHING;

INSERT INTO estudiantes (nombre, codigo, expediente) 
VALUES ('Estudiante Prueba 2', 'AP22-I04-003', '25664')
ON CONFLICT (codigo) DO NOTHING;
