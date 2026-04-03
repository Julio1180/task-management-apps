📋 Task Management App – Angular 21

Task management application built with Angular 21, TypeScript, and standalone components, with a strong focus on modern Angular architecture, scalability, and maintainable best practices.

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
Standalone Components → Simplified architecture and improved performance (tree-shaking)
Reactive Forms → Advanced validation and full control over form state
Signals (Angular) → Fine-grained reactivity and optimized rendering
Separation of concerns → Business logic handled in services, UI handled in components
Mock data (in-memory) → No backend required, using reactive state
Routing configured and ready for lazy loading

📁 Project Structure
src/app/
├── models/ # Interfaces and types  
├── services/ # Business logic (TaskService)  
├── components/ # UI components (standalone)  
├── app.routes.ts # Routing configuration  
├── app.config.ts # App configuration  
├── app.component.ts/html/css # Root component  
└── main.ts # Entry point

🚀 Installation & Run
git clone https://github.com/Julio1180/task-management-apps.git
cd task-management-apps
npm install
ng serve

👉 http://localhost:4200

🏗️ Build for Production
ng build --configuration production
🧪 Testing
84 unit tests implemented
Built with Vitest
Angular standalone components (Angular 17+ / 21 compatible)
Covers:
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
ng serve # Development server  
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
# task-management-apps
