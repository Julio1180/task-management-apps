# 📋 Task Management App - Angular 21

Aplicación de gestión de tareas desarrollada con **Angular 21**, **TypeScript** y **Componentes Standalone**.

## 🎯 Características Principales

- ✅ Listado de tareas con información completa
- ✅ Filtros por texto, estado y prioridad
- ✅ Ordenación por fecha de vencimiento y prioridad
- ✅ Crear nuevas tareas
- ✅ Editar tareas existentes
- ✅ Cambio rápido de estado (toggle)
- ✅ Vista de detalle de cada tarea
- ✅ Resumen con métricas
- ✅ Interfaz responsiva
- ✅ Validaciones en formularios

## 📋 Requisitos Previos

Asegúrate de tener instalado en tu sistema:

- **Node.js** v20.x o superior
- **npm** v10.x o superior
- **Angular CLI** v21.0.0
- **TypeScript** v5.3.0

## 🚀 Instalación y Ejecución

### 1. Clonar o descargar el repositorio

```bash
git clone https://github.com/tu-usuario/task-management-apps.git
cd task-management-apps
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar la aplicación

```bash
ng serve
# O con watch
ng serve --watch
```

La aplicación estará disponible en `http://localhost:4200`

### 4. Compilar para producción

```bash
ng build --configuration production
```

Los archivos compilados estarán en la carpeta `dist/`.

## 📁 Estructura del Proyecto

```
src/app/
├── models/
│   └── task.model.ts                 # Interfaces y tipos de datos
├── services/
│   └── task.service.ts               # Lógica de negocio
├── components/
│   ├── app-header/                   # Encabezado principal
│   ├── task-summary/                 # Resumen de métricas
│   ├── task-list/                    # Listado con filtros
│   ├── task-form/                    # Formulario de creación/edición
│   └── task-detail/                  # Vista detallada de tarea
├── app.routes.ts                     # Definición de rutas
├── app.config.ts                     # Configuración de la aplicación
├── app.component.ts/html/css         # Componente raíz
└── main.ts                           # Punto de entrada
```

## 🛠️ Decisiones Técnicas

### Componentes Standalone

- **Por qué**: Simplificar la estructura, mejor tree-shaking y performance
- **Cómo**: Cada componente tiene `standalone: true` e importa sus dependencias

### Reactive Forms (Formularios Reactivos)

- **Por qué**: Control granular, validaciones avanzadas y mejor testing
- **Cómo**: Uso de `FormBuilder` y `FormGroup` con validadores

### Signals (Angular Signals)

- **Por qué**: Reactividad granular, mejor performance, menos re-renders
- **Cómo**: Se utilizan en el servicio para estado global reactivo

### Datos Mock (En memoria)

- **Por qué**: No requiere backend, simplifica el desarrollo
- **Cómo**: Los datos se almacenan en `TaskService` usando Signals

### Routing con lazy loading ready

- **Por qué**: Escalabilidad futura
- **Cómo**: Estructura modular lista para implementar lazy loading

## 🧪 Características Implementadas

### ✅ Requisitos Funcionales

1. **Listado de tareas**: ✓ Muestra título, descripción, prioridad, estado, fecha
2. **Filtros**: ✓ Por texto, estado y prioridad
3. **Ordenación**: ✓ Por fecha de vencimiento y prioridad
4. **Alta de tarea**: ✓ Validaciones mínimas (título, prioridad, fecha)
5. **Edición**: ✓ Editar cualquier tarea existente
6. **Cambio rápido**: ✓ Toggle de estado desde el listado
7. **Detalle**: ✓ Vista en `/tasks/:id`
8. **Resumen**: ✓ Métricas totales, pendientes, completadas, vencidas

### ✅ Requisitos Técnicos

- Angular 21 ✓
- TypeScript ✓
- Componentes Standalone ✓
- Routing ✓
- Formularios Reactivos ✓
- Manejo de datos con Signals ✓

### ✅ Bonus Opcionales

- Uso de Signals: ✓ En servicio y componentes
- Manejo de estados vacíos: ✓ "No hay tareas"
- Interfaz accesible: ✓ Labels, aria-labels implícitos, navegación teclado
- Diseño responsivo: ✓ Mobile-first

## 📝 Supuestos Realizados

1. **Datos persistentes en sesión**: Los datos se guardan en memoria durante la sesión
2. **IDs únicos**: Generados con `Date.now()`
3. **Fechas en zona horaria local**: Se formatean según locale "es-ES"
4. **Sin autenticación**: Aplicación abierta al público
5. **Tareas de prueba**: Incluidas 5 tareas de ejemplo al iniciar

## 🎨 Guía de Estilos

- **Colores principales**: Gradiente púrpura (#667eea - #764ba2)
- **Tipografía**: System fonts para mejor performance
- **Responsive**: Breakpoints en 640px y 768px
- **Accesibilidad**: Contraste WCAG AA

## 🐛 Validaciones Incluidas

### Formulario de Tarea

- **Título**: Requerido, mínimo 3 caracteres
- **Descripción**: Requerida, mínimo 5 caracteres
- **Prioridad**: Requerida (low, medium, high)
- **Estado**: Requerido (pending, in_progress, done)
- **Fecha**: Requerida, formato válido

## 🚀 Próximas Mejoras (Opcionales)

- [ ] Tests unitarios con Jasmine/Karma
- [ ] Lazy loading de rutas
- [ ] Persistencia en localStorage
- [ ] Backend API REST
- [ ] WebSockets para tiempo real
- [ ] Animaciones de transición
- [ ] Modo oscuro
- [ ] Exportar tareas a PDF/CSV
- [ ] Notificaciones de tareas vencidas

## 📦 Scripts Disponibles

```bash
# Desarrollo
ng serve

# Build producción
ng build --configuration production

# Linting
ng lint

# Tests
ng test

# Generar componente
ng generate component nombre

# Generar servicio
ng generate service nombre
```

## 🔧 Configuración TypeScript

El proyecto usa `tsconfig.json` con:

- Strict mode habilitado
- Target: ES2022
- Module: ESNext
- Lib: ES2022, DOM

## 📞 Soporte y Contacto

Para dudas o sugerencias sobre la implementación, consulta la documentación oficial:

- [Angular 21 Docs](https://angular.io/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

---

**Desarrollado con Angular 21**
