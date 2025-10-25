# Parcial Docker Integrado Melissa Alvarado

## Ejercicio 1 - Servicio Base con Dockerfile

### Descripción
Servicio Node.js con Express que expone endpoints informativos.

### Endpoints
- `GET /` - Información del estudiante
- `GET /health` - Estado del servicio

### Comandos ejecutados
```bash
# Construir imagen
docker build -t parcial-api .

# Ejecutar contenedor
docker run -d -p 3000:3000 --name parcial-api-container parcial-api

# Verificar estado
docker ps

# Probar endpoints
curl http://localhost:3000/
curl http://localhost:3000/health

# Ver logs
docker logs parcial-api-container

# Detener contenedor
docker stop parcial-api-container

# Eliminar contenedor
docker rm parcial-api-container

## Ejercicio 2 - Persistencia con PostgreSQL

### Descripción
Base de datos PostgreSQL con volumen persistente para almacenar información de estudiantes.

### Comandos ejecutados
```bash
# Crear volumen
docker volume create db_data

# Ejecutar PostgreSQL
docker run -d \
  --name parcial-postgres \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=12345 \
  -e POSTGRES_DB=parcial_db \
  -v db_data:/var/lib/postgresql/data \
  -p 5432:5432 \
  postgres:15-alpine

# Conectar a la base de datos
docker exec -it parcial-postgres psql -U admin -d parcial_db

# Verificar volumen
docker volume inspect db_data

# Reiniciar y verificar persistencia
docker restart parcial-postgres
docker exec -it parcial-postgres psql -U admin -d parcial_db -c "SELECT * FROM estudiantes;"
```

### Estructura de base de datos

**Tabla: estudiantes**
- id (SERIAL PRIMARY KEY)
- nombre (VARCHAR)
- codigo (VARCHAR UNIQUE)
- expediente (VARCHAR)
- fecha_registro (TIMESTAMP)

### Variables de entorno
- POSTGRES_USER=admin
- POSTGRES_PASSWORD=12345
- POSTGRES_DB=parcial_db

### Persistencia validada
✅ Datos persisten después de detener/iniciar contenedor  
✅ Volumen db_data mantiene integridad  
✅ 3 registros de prueba insertados y recuperados


## Ejercicio 3 - Integración Completa con Docker Compose

### Descripción
Orquestación completa de servicios usando Docker Compose con red privada, healthcheck y persistencia.

### Arquitectura
- **API Service**: Node.js + Express (puerto 3000)
- **DB Service**: PostgreSQL 15 (puerto 5432)
- **Red**: app_net (bridge)
- **Volumen**: db_data (persistente)

### Comandos ejecutados
```bash
# Levantar servicios
docker compose up -d --build

# Ver estado
docker compose ps

# Ver logs
docker compose logs -f

# Inicializar BD
docker cp init.sql parcial-postgres:/init.sql
docker exec -it parcial-postgres psql -U admin -d parcial_db -f /init.sql

# Probar endpoints
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/db-status
curl http://localhost:3000/estudiantes

# Verificar red
docker network inspect parcial-docker-integrado_app_net

# Detener servicios
docker compose down

# Detener y eliminar volúmenes
docker compose down -v
```

### Endpoints disponibles

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/` | GET | Información del estudiante |
| `/health` | GET | Estado del servicio |
| `/db-status` | GET | Estado de conexión a BD |
| `/estudiantes` | GET | Lista de estudiantes |

### Características implementadas

✅ Docker Compose versión 3.8  
✅ Red privada app_net  
✅ Healthcheck en PostgreSQL (pg_isready)  
✅ depends_on con condición de healthcheck  
✅ Variables de entorno en archivo .env  
✅ Volumen persistente db_data  
✅ Usuario no-root en API  
✅ Restart policy (unless-stopped)  
✅ Comunicación entre servicios por nombre  

### Variables de entorno (.env)
```
POSTGRES_USER=admin
POSTGRES_PASSWORD=12345
POSTGRES_DB=parcial_db
POSTGRES_PORT=5432
API_PORT=3000
NODE_ENV=production
```

### Estructura del proyecto
```
parcial-docker-integrado/
├── docker-compose.yml
├── Dockerfile
├── .dockerignore
├── .env
├── server.js
├── package.json
├── init.sql
├── README.md
└── docs/
    └── evidencias/
        ├── ejercicio1/
        ├── ejercicio2/
        └── ejercicio3/
```

### Evidencias
Ver carpeta `docs/evidencias/ejercicio3/`

---

## 📊 Checklist Final

### Ejercicio 1
- [x] Contenedor levanta sin errores
- [x] Endpoint / responde datos personales
- [x] Endpoint /health devuelve { status: 'OK' }
- [x] Dockerfile no usa usuario root
- [x] Imagen con tamaño <200MB

### Ejercicio 2
- [x] Contenedor PostgreSQL corriendo
- [x] Volumen db_data creado
- [x] Datos persisten tras reinicio
- [x] Variables de entorno aplicadas
- [x] README actualizado

### Ejercicio 3
- [x] docker-compose.yml funcional v3.8
- [x] Red app_net creada
- [x] Servicios api y db comunican
- [x] Healthcheck marca healthy
- [x] API conecta exitosamente con DB
- [x] README completo
- [x] Evidencias en /docs/evidencias


## 📝 Notas adicionales

- Todos los servicios usan imágenes Alpine para optimización
- Implementación de seguridad con usuario no-root
- Healthcheck garantiza disponibilidad antes de iniciar dependencias
- Persistencia garantizada con volúmenes nombrados
- Variables sensibles externalizadas en .env
