# HTML Animation to MP4 Renderer - Technical Documentation

## Descripción General

**HTML Animation to MP4 Renderer** es una aplicación web que convierte animaciones HTML en archivos de video MP4 descargables. El procesamiento ocurre completamente en el navegador del usuario, sin necesidad de servidor backend.

## Arquitectura

### Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Tailwind CSS 4
- **Editor de Código**: Prism.js para resaltado de sintaxis
- **Captura de Frames**: html2canvas para renderizado de DOM a canvas
- **Codificación de Video**: FFmpeg.wasm (WebAssembly) para codificación H.264
- **Testing**: Vitest para pruebas unitarias

### Componentes Principales

#### 1. **HtmlEditor** (`client/src/components/HtmlEditor.tsx`)
- Editor de código con resaltado de sintaxis en tiempo real
- Sincronización de scroll entre editor y vista previa
- Numeración de líneas
- Soporte para copiar/pegar código HTML

#### 2. **PreviewPanel** (`client/src/components/PreviewPanel.tsx`)
- Iframe aislado para renderizar HTML
- Protección contra scripts maliciosos mediante sandbox
- Visualización en tiempo real de cambios
- Información técnica de resolución

#### 3. **ExportPanel** (`client/src/components/ExportPanel.tsx`)
- Configuración de parámetros de exportación
- Validación estricta de entrada
- Captura frame-a-frame
- Codificación MP4 con FFmpeg.wasm
- Barra de progreso visible
- Manejo robusto de errores y cleanup

#### 4. **Home** (`client/src/pages/Home.tsx`)
- Layout principal con dos columnas
- Panel izquierdo: editor + configuración
- Panel derecho: preview + exportación
- Interfaz técnica con cuadrícula de fondo

## Flujo de Exportación

```
1. Validación de parámetros
   ↓
2. Inicialización de FFmpeg.wasm
   ↓
3. Creación de iframe temporal
   ↓
4. Inyección de HTML en iframe
   ↓
5. Captura frame-a-frame con html2canvas
   ↓
6. Escritura de frames a FFmpeg
   ↓
7. Codificación H.264 a MP4
   ↓
8. Generación de URL de descarga
   ↓
9. Cleanup de recursos
```

## Validación de Parámetros

### Duración
- Rango: 1-60 segundos
- Validación: Clamp automático + error explícito

### FPS (Frames Per Second)
- Valores válidos: 24, 30, 60
- Sincronización: Cada frame se captura con delay = 1000/fps ms

### Resolución
- Ancho: 320-3840 píxeles
- Alto: 180-2160 píxeles
- Aspect Ratio: Se calcula automáticamente

## Limitaciones y Consideraciones

### Limitaciones Actuales

1. **Sin soporte de audio**: La herramienta solo captura contenido visual. No hay procesamiento de audio.

2. **Memoria**: Todos los frames se acumulan en memoria antes de codificación. Para animaciones muy largas (>30 segundos en 4K), puede haber limitaciones de memoria del navegador.

3. **Complejidad de animaciones**: Animaciones CSS simples funcionan bien. Animaciones complejas con muchos elementos pueden requerir más tiempo de captura.

4. **Navegadores soportados**: Requiere soporte para:
   - WebAssembly (FFmpeg.wasm)
   - Canvas API (html2canvas)
   - Blob API (descarga de archivos)

### Optimizaciones Futuras

1. **Streaming de frames**: Escribir frames a FFmpeg incrementalmente en lugar de acumular en memoria.

2. **Web Workers**: Usar workers para captura paralela de frames sin bloquear UI.

3. **Compresión adaptativa**: Ajustar CRF (Constant Rate Factor) basado en complejidad de contenido.

4. **Caché de frames**: Detectar frames idénticos y reutilizarlos.

## Pruebas

### Tests Unitarios

```bash
pnpm test
```

Incluye validación de:
- Rango de duración
- Valores de FPS válidos
- Rango de resolución
- Casos límite y combinaciones

### Ejemplos de Animaciones

#### Animación Simple (Pulse)
```html
<div style="animation: pulse 2s infinite;">
  Contenido
</div>
<style>
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }
</style>
```

#### Animación Compleja (Gradiente Animado)
```html
<div style="animation: gradient 3s infinite; background: linear-gradient(90deg, #667eea, #764ba2);">
  Contenido
</div>
<style>
  @keyframes gradient {
    0% { background-position: 0%; }
    100% { background-position: 100%; }
  }
</style>
```

## Configuración de Desarrollo

### Dependencias Principales

```json
{
  "prismjs": "^1.30.0",
  "html2canvas": "^1.4.1",
  "@ffmpeg/ffmpeg": "^0.12.15",
  "@ffmpeg/util": "^0.12.2"
}
```

### Variables de Entorno

No se requieren variables de entorno especiales. FFmpeg.wasm se carga desde CDN (jsDelivr).

## Diseño Visual

### Paleta de Colores

- **Fondo**: Blanco puro (#FFFFFF)
- **Cuadrícula**: Gris muy claro (#E8E8E8)
- **Cian Pastel**: oklch(0.75 0.12 200)
- **Rosa Suave**: oklch(0.75 0.15 330)
- **Texto Principal**: Negro (#000000)
- **Texto Secundario**: Gris oscuro

### Tipografía

- **Titulares**: Sans-serif bold (Inter)
- **Código**: Monoespaciada (Courier New)
- **Etiquetas**: Monoespaciada uppercase

## Performance

### Benchmarks Aproximados

| Configuración | Tiempo Estimado | Tamaño Archivo |
|---|---|---|
| 1280x720, 30 FPS, 5s | 15-20s | 2-5 MB |
| 1920x1080, 30 FPS, 10s | 40-60s | 8-15 MB |
| 3840x2160, 24 FPS, 30s | 120-180s | 50-100 MB |

*Nota: Los tiempos varían según complejidad de la animación y capacidad del navegador.*

## Troubleshooting

### FFmpeg no carga
- Verificar conexión a internet (CDN jsDelivr)
- Revisar consola del navegador para errores de CORS
- Intentar en navegador diferente

### Frames no se capturan
- Verificar que el HTML sea válido
- Revisar que las animaciones CSS sean soportadas
- Comprobar que no haya scripts que bloqueen la captura

### Archivo MP4 muy grande
- Reducir resolución
- Reducir duración
- Reducir complejidad de animación

## Referencias

- [FFmpeg.wasm Documentation](https://ffmpegwasm.netlify.app/)
- [html2canvas Documentation](https://html2canvas.hertzen.com/)
- [Prism.js Documentation](https://prismjs.com/)
- [WebAssembly MDN](https://developer.mozilla.org/es/docs/WebAssembly)
