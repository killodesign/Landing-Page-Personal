# Plan de Desarrollo: Landing Page Personal (MVP)

**Propietario:** Miguel Ángel Martín Rodríguez (@killodesign)
**Stack:** Vite + HTML5 + CSS3 (Moderno/Variables) + JS Vanilla + Vitest (TDD)

## Secciones Propuestas
1. **Hero:** Presentación impactante, nombre y tagline.
2. **Sobre mí:** Breve descripción profesional y enfoque.
3. **Proyectos:** Grid de trabajos destacados (Card components).
4. **Skills:** Stack tecnológico representado de forma visual.
5. **Contacto:** Enlaces a redes sociales y formulario/email.

## Fases del MVP (ODD/Strict TDD)

### Fase 1: Setup y Estructura Base (Skeleton)
- [ ] Configuración de Vite y Vitest.
- [ ] Primer test unitario (probar que el DOM se carga correctamente).
- [ ] Estructura HTML semántica base (index.html).

### Fase 2: Componentes y Estilos Core
- [ ] Implementación de CSS Variables para diseño moderno/dark mode.
- [ ] Test-first para componentes funcionales (ej. navegación, filtrado de proyectos).
- [ ] Diseño responsive (Mobile First).

### Fase 3: Contenido y Detalle
- [ ] Carga de datos de proyectos (JSON local o constantes).
- [ ] Animaciones ligeras (Intersection Observer).
- [ ] Optimización de velocidad (Lighthouse 100/100).

### Fase 4: Deployment
- [ ] Configuración de GitHub Actions para despliegue automático.
