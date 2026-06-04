# HTML Animation to MP4 Renderer - Setup para GitHub

## Descripción
Aplicación web para convertir animaciones HTML en videos MP4 descargables usando WebCodecs API nativa (sin dependencias externas).

## Características
- Editor HTML con resaltado de sintaxis (Prism)
- Carga de archivos HTML
- Vista previa en tiempo real en iframe aislado
- Configuración de parámetros: duración (1-60s), FPS (24/30/60), resolución (320-3840 x 180-2160)
- Renderizado frame-a-frame con html2canvas
- Exportación MP4 con WebCodecs API nativa
- Codificación H.264 con contenedor ISO BMFF
- Barra de progreso durante exportación
- Validación estricta de parámetros
- Interfaz técnica con diseño matemático (cuadrícula, formas geométricas)

## Stack Tecnológico
- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **Backend**: Express 4, tRPC 11
- **Video**: WebCodecs API (VideoEncoder nativo)
- **Captura**: html2canvas
- **Base de datos**: MySQL/TiDB con Drizzle ORM
- **Autenticación**: Manus OAuth
- **Testing**: Vitest

## Requisitos Previos
- Node.js 22.13.0+
- pnpm 10.4.1+
- MySQL/TiDB (para base de datos)

## Instalación Local

### 1. Clonar el repositorio
```bash
git clone <tu-repo>
cd html-animation-renderer
```

### 2. Instalar dependencias
```bash
pnpm install
```

### 3. Configurar variables de entorno
Crear archivo `.env.local`:
```env
DATABASE_URL=mysql://usuario:contraseña@localhost:3306/html_animation_renderer
JWT_SECRET=tu_jwt_secret_aqui
VITE_APP_ID=tu_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://manus.im
```

### 4. Configurar base de datos
```bash
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

### 5. Ejecutar en desarrollo
```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:3000`

## Scripts Disponibles

```bash
# Desarrollo
pnpm dev

# Build para producción
pnpm build

# Iniciar servidor de producción
pnpm start

# Ejecutar tests
pnpm test

# Verificar tipos TypeScript
pnpm check

# Formatear código
pnpm format

# Generar migraciones de base de datos
pnpm drizzle-kit generate
```

## Estructura del Proyecto

```
html-animation-renderer/
├── client/                    # Frontend React
│   ├── src/
│   │   ├── pages/            # Páginas principales
│   │   ├── components/       # Componentes reutilizables
│   │   ├── services/         # Servicios (webCodecsEncoder)
│   │   ├── hooks/            # Custom hooks
│   │   └── lib/              # Utilidades
│   └── public/               # Archivos estáticos
├── server/                    # Backend Express + tRPC
│   ├── routers.ts            # Procedimientos tRPC
│   ├── db.ts                 # Funciones de base de datos
│   └── _core/                # Configuración core
├── drizzle/                  # Esquema y migraciones
├── shared/                   # Código compartido
└── package.json
```

## Características Principales

### Editor HTML
- Resaltado de sintaxis con Prism
- Opción para pegar código directamente
- Carga de archivos HTML
- Validación en tiempo real

### Vista Previa
- Renderizado en tiempo real en iframe aislado
- Muestra resolución y aspect ratio
- Actualización instantánea al cambiar código

### Exportación
- Captura frame-by-frame sincronizada
- VideoEncoder nativo (WebCodecs API)
- Codificación H.264
- Contenedor MP4 con ISO BMFF
- Barra de progreso visible
- Descarga automática del archivo

### Compatibilidad
- Chrome 94+
- Edge 94+
- Safari 16+
- Fallback con mensaje claro para navegadores no compatibles

## Testing

```bash
# Ejecutar todos los tests
pnpm test

# Tests incluidos
- Validación de parámetros de exportación
- Validación de HTML
- Autenticación (logout)
```

## Documentación

- `TECHNICAL_NOTES.md` - Notas técnicas sobre la implementación
- `todo.md` - Historial de tareas completadas

## Licencia
MIT

## Contribuciones
Las contribuciones son bienvenidas. Por favor:
1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Soporte
Para reportar bugs o sugerencias, abre un issue en GitHub.
