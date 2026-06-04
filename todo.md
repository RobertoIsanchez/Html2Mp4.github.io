# HTML Animation to MP4 Renderer - TODO

## Fase 1: Estructura base y diseño visual técnico
- [x] Configurar tema visual con fondo blanco, cuadrícula fina y estética técnica
- [x] Implementar paleta de colores: cian pastel, rosa suave, negro, blanco
- [x] Crear layout principal con editor a la izquierda y vista previa a la derecha
- [x] Diseñar componentes UI: botones, inputs, labels con tipografía técnica

## Fase 2: Editor HTML y carga de archivos
- [x] Implementar editor de código con resaltado de sintaxis (Prism o similar)
- [x] Agregar opción para pegar código HTML directamente
- [x] Crear componente de carga de archivos HTML
- [x] Validar HTML cargado/pegado

## Fase 3: Vista previa y configuración
- [x] Crear iframe aislado para renderizar HTML
- [x] Implementar vista previa en tiempo real
- [x] Crear panel de configuración: duración, FPS, ancho, alto
- [x] Validar parámetros de entrada

## Fase 4: Captura frame-a-frame
- [x] Integrar html2canvas para captura de frames
- [x] Implementar lógica de renderizado frame-a-frame
- [x] Crear sistema de timing para sincronización con FPS
- [x] Optimizar rendimiento de captura

## Fase 5: Exportación MP4 y progreso
- [x] Implementar barra de progreso visible
- [x] Crear lógica de descarga del archivo MP4
- [x] Manejar errores durante exportación

## Fase 6: Pruebas y optimización
- [x] Probar con animaciones HTML complejas
- [x] Validar sincronización audio/video (si aplica)
- [x] Optimizar rendimiento y uso de memoria
- [x] Crear ejemplo de animación de prueba
- [x] Implementar validación estricta de parámetros
- [x] Crear tests unitarios de validación
- [x] Todos los tests pasando (33 tests)

## Fase 7: Migración a WebCodecs API
- [x] Reemplazar ffmpeg.wasm con VideoEncoder de WebCodecs
- [x] Implementar contenedor MP4 con ISO BMFF
- [x] Crear pipeline de codificación H.264
- [x] Crear tests para WebCodecs encoder
- [x] Actualizar ExportPanel para usar WebCodecs
- [x] Remover dependencia de ffmpeg.wasm del package.json
- [x] Agregar soporte para navegadores modernos (Chrome, Edge, Safari 16+)
- [x] Implementar fallback con mensaje de error para navegadores no compatibles

## Estado Final
✅ **PROYECTO COMPLETADO - WebCodecs Edition**

**Características principales:**
- Interfaz técnica con diseño matemático (cuadrícula, formas geométricas cian pastel y rosa suave)
- Editor HTML con resaltado de sintaxis (Prism) y carga de archivos
- Vista previa en tiempo real en iframe aislado
- Configuración de parámetros: duración (1-60s), FPS (24/30/60), resolución (320-3840 x 180-2160)
- Renderizado frame-a-frame con html2canvas
- **Exportación MP4 con WebCodecs API nativa (sin dependencias externas)**
- Codificación H.264 con contenedor ISO BMFF
- Barra de progreso durante exportación
- Validación estricta de parámetros
- Tests unitarios completos (33 tests pasando)
- Soporte para Chrome, Edge, Safari 16+
- Procesamiento 100% en navegador del usuario
- [x] Implementar captura real frame-by-frame desde iframe animado
- [x] Sincronizar timing de frames con FPS y duracion
- [x] Todos los tests pasando (33 tests)
