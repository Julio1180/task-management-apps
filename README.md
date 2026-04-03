📋 Task Management App – Angular 21

Task management application developed with Angular 21, TypeScript, and standalone components, with a focus on modern architecture, scalability, and best practices.

🎯 Features
✅ Task management (Create, Read, Update, Delete)
✅ Filtering by text, status and priority
✅ Sorting by due date and priority
✅ Task detail view
✅ Task summary with metrics
✅ Quick status toggle
✅ Reactive forms with validation
✅ Responsive UI (mobile-first)

🧱 Architecture & Technical Decisions

Standalone Components
→ Simplified architecture and better performance (tree-shaking)
Reactive Forms
→ Advanced validation and full control over form state
Signals (Angular)
→ Fine-grained reactivity and optimized rendering
Separation of concerns
→ Business logic handled in services
→ UI handled in components
Mock data (in-memory)
→ No backend required, using reactive state
Routing ready for scalability
→ Structure prepared for lazy loading

📁 Project Structure
src/app/
├── models/ # Interfaces and types
├── services/ # Business logic (TaskService)
├── components/ # UI components (standalone)
├── app.routes.ts # Routing configuration
├── app.config.ts # App configuration
├── app.component # Root component
└── main.ts # Entry point

🚀 Installation & Run

1. Clone the repository
   git clone https://github.com/Julio1180/task-management-apps.git
   cd task-management-apps
2. Install dependencies
   npm install
3. Run the application
   ng serve

👉 http://localhost:4200

🏗️ Build for Production
ng build --configuration production
🧪 Testing
✅ 84 unit tests implemented
✅ Built with Vitest
✅ Covers:
Business logic
Components
Routing
Forms
UI behavior
📊 Functional Coverage
Core Features
Task list with full information
Filtering (text, status, priority)
Sorting (date, priority)
Create & edit tasks
Quick status toggle
Task detail view (/tasks/:id)
Summary dashboard (metrics)
Technical Features
Angular 21
TypeScript
Standalone Components
Reactive Forms
Signals
Routing
🎨 UX / UI
Mobile-first responsive design
Clean and minimal interface
Accessible (labels, navigation, contrast)
Smooth and intuitive user experience

🧠 Assumptions
Data stored in memory (no persistence)
IDs generated with Date.now()
Locale set to es-ES
No authentication required
Sample data included on load

📝 Form Validations
Title → required (min 3 chars)
Description → required (min 5 chars)
Priority → required
Status → required
Due date → required and valid

🚀 Future Improvements
LocalStorage / persistence layer
Backend API (Node.js / Express)
Lazy loading modules
Dark mode
Animations
Notifications

📦 Scripts
ng serve # Development
ng build # Production build
ng test # Run tests
ng lint # Linting

🔥 Key Highlights
✔ Modern Angular 21 architecture
✔ Strong focus on scalability and maintainability
✔ Fully tested and structured
✔ Clean separation of concerns
✔ Production-ready approach

💬 Conclusion
This project reflects a structured and scalable frontend architecture, focused on maintainability, performance, and real-world user behavior.

🇪🇸 Versión en Español
📋 Resumen

Aplicación de gestión de tareas desarrollada con Angular 21, TypeScript y componentes standalone.

🎯 Características
CRUD de tareas
Filtros por texto, estado y prioridad
Ordenación
Vista de detalle
Resumen de métricas
Validaciones de formularios
UI responsive

🧱 Arquitectura
Componentes standalone
Formularios reactivos
Signals (reactividad)
Separación de responsabilidades
Datos mock en memoria
Routing preparado para escalabilidad

🚀 Instalación
git clone https://github.com/Julio1180/task-management-apps.git
cd task-management-apps
npm install
ng serve

🧪 Testing
84 tests unitarios
Validación de lógica + UI
Framework: Vitest

📊 Cobertura funcional
Listado de tareas
Filtros y ordenación
Creación y edición
Toggle de estado
Vista de detalle
Resumen

🎨 UX / UI
Diseño responsive
Interfaz limpia
Accesibilidad básica
Experiencia de usuario optimizada

🧠 Supuestos
Datos en memoria
IDs con Date.now()
Sin autenticación
Datos de ejemplo incluidos

🔥 Conclusión
Este proyecto refleja una arquitectura frontend estructurada y escalable, centrada en mantenibilidad, rendimiento y comportamiento real del usuario.
