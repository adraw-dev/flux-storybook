# Migration Status — sc-ang-libdesignsystem ➜ sc-react-flux-libdesignsystem

## 1) Contexto
Migración progresiva por fases desde Angular hacia React + Vite + TypeScript, tomando como fuente obligatoria el proyecto `sc-ang-libdesignsystem` (estructura, lógica, componentes, integración con Figma y tokens del design system).

---

## 2) Estado actual

### ✅ Completado
- Creación de proyecto `sc-react-flux-libdesignsystem` con:
  - React + Vite + TypeScript
  - Alias de imports (ej. `@/`)
- Base de arquitectura migrada:
  - `src/infrastructure`
  - `src/config`
- Adaptación inicial de integración con API/tokens de Figma:
  - servicios/adaptadores equivalentes a la lógica Angular
- Migración de átomos:
  - `Button`
  - `TextField`
  - `Avatar`
  - `IconButton`
  - `Badge`
  - `CheckBox`
  - `Tooltip`
- Tipografía y estilos base del proyecto Angular:
  - Fuente `Red Hat Display` copiada e integrada globalmente
  - Variables y reset global alineados con Angular
- Página principal:
  - Header “light blue”/azul ocupando el ancho completo
  - Selector en header estilo “Pruebas > Átomos”
  - Solo componentes migrados visibles en navegación
  - Demos activas para `Button`, `TextField`, `Avatar`, `IconButton`, `Badge`, `CheckBox` y `Tooltip`
  - Vista de `Button` con grid validado como referencia visual
- Integración entre componentes migrados:
  - `Avatar` ya expone estado visual equivalente y demo por tamaños/fondos
  - `IconButton` ya consume tokens reales y quedó integrado en la app de demos
  - `Badge` ya quedó migrado y `IconButton` usa el `Badge` React en lugar de un placeholder
  - `CheckBox` ya quedó migrado con soporte para estados `checked`, `disabled` e `indeterminate`, además de demo de selección grupal
  - `Tooltip` ya quedó migrado con soporte para 16 posiciones distintas y dos estilos (`On`/`Off`)
- Validación técnica:
  - `vite build` exitoso después de cada iteración relevante de migración

### ⚠️ En progreso
- Consolidación de paridad visual/funcional entre Angular y React para los átomos ya migrados.
- Sustitución de fallbacks temporales restantes por sus equivalentes migrados cuando aplique.

### ⛔ Pendiente
- Migración de más átomos (resto del catálogo).
- Migración de moléculas y organismos.
- Cobertura de tests unitarios y visuales.
- Documentación técnica por componente migrado.
- Normalización final de `tsconfig.json` para que `tsc --noEmit` no falle por configuración heredada ajena a los componentes migrados.

---

## 3) Decisiones técnicas tomadas
- Arquitectura React idiomática, reutilizando lógica existente de Angular cuando aplica.
- Tipado fuerte con TypeScript para modelos/tokens.
- Servicios desacoplados en `infrastructure` para facilitar escalabilidad de migraciones.
- Base preparada para migración incremental sin bloquear entregas parciales.
- Los tokens continúan resolviéndose desde la misma base CDN/Figma del proyecto Angular.
- Se reutiliza el patrón de extractor + editor + helper de estilos para mantener coherencia entre componentes.
- Las demos viven dentro del proyecto React y sirven como reemplazo progresivo del test app Angular.

---

## 4) Estructura objetivo (resumen)
- `src/config` → configuración de entorno/design system.
- `src/infrastructure` → acceso a API Figma, extractores/adaptadores de tokens, utilidades de transformación.
- `src/components/atoms` → componentes base migrados (`Button`, `TextField`, `Avatar`, `IconButton`, `Badge`, `CheckBox`, `Tooltip`).
- `src/demos/components` → ejemplos de uso y validación visual por componente.

### Estado actual de carpetas clave
- `src/config`
  - configuración base de CDN/tokens
- `src/infrastructure`
  - `propertiesCdnExtractor`
  - `uiComponentEditor`
  - `baseUiLeaf`
  - `orchestrator`
  - `models`
  - `iconService`
- `src/components/atoms`
  - `button`
  - `text-field`
  - `avatar`
  - `icon-button`
  - `badge`
  - `check-box`
  - `tooltip`
- `src/demos/components`
  - `button-demo`
  - `textfield-demo`
  - `avatar-demo`
  - `icon-button-demo`
  - `badge-demo`
  - `check-box-demo`
  - `tooltip-demo`
  - `header`

---

## 5) Backlog inmediato
1. Definir checklist de “Definition of Done” por componente migrado.
2. Migrar siguiente bloque de átomos prioritarios (`Radio Button`, `InfoButton`, `Switch`).
3. Agregar tests:
   - Render por variantes/tamaños
   - Estados interactivos
   - Contratos de props
4. Validar paridad con Angular:
   - Tokens aplicados
   - Comportamiento UI
   - Accesibilidad base (focus, labels, disabled, errores)
5. Preparar guía de migración para moléculas.
6. Integración de `Tooltip` con componentes que lo usan (`IconButton` ya lo soporta, evaluar su expansión).
7. Después de próximos átomos, evaluar migrar `InfoButton` y cerrar dependencias de composición entre átomos.

---

## 6) Riesgos y mitigaciones
- **Riesgo:** divergencia visual respecto a Angular/Figma.  
  **Mitigación:** snapshots visuales y checklist de paridad por componente.
- **Riesgo:** diferencias de comportamiento por cambio de framework.  
  **Mitigación:** pruebas de interacción y contrato de props.
- **Riesgo:** acoplamiento prematuro en infraestructura.  
  **Mitigación:** mantener adaptadores puros y tipados.
- **Riesgo:** deuda temporal por reemplazos parciales de componentes compuestos.  
  **Mitigación:** migrar primero dependencias transversales como `Tooltip`.
- **Riesgo:** falsos positivos o ruido de tooling por configuración TypeScript heredada.  
  **Mitigación:** corregir `tsconfig` en una tarea separada para no mezclarlo con la migración funcional.

---

## 7) Próximo paso recomendado
Continuar con el siguiente bloque de átomos según prioridad: `Radio Button`, `InfoButton`, o `Switch`.

Secuencia sugerida post-Tooltip:
1. `Radio Button`
2. `InfoButton`
3. `Switch`
4. siguiente grupo de átomos de alta reutilización

Mantener la estrategia actual:
**migración + demo + validación de build + actualización de este archivo**.