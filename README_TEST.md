# 🧪 Unit Testing – Task Management App

## 📌 Overview

This project includes a **robust unit testing suite** that validates both **business logic** and **UI behavior**, ensuring reliability and maintainability across the application.

Tests are implemented using Vitest with Angular 17+ standalone components, following a modern and efficient testing approach.

---

## 📊 Test Coverage

A total of **84 unit tests** covering all key areas of the application:

### 🔧 Service Layer

**TaskService – 17 tests**

- CRUD operations
- Filtering logic
- Sorting
- Summary calculations

---

### 🧩 Core Application

**App – 4 tests**

- Initialization
- Routing integration

**AppRoutes – 6 tests**

- Route configuration
- Navigation structure

**AppComponent – 4 tests**

- Component creation
- Header rendering

**AppHeader – 5 tests**

- Header behavior
- Navigation interactions

---

### 📋 Feature Components

**TaskList – 11 tests**

- Filtering, sorting, search
- Data rendering

**TaskDetail – 12 tests**

- Navigation
- Delete actions
- Data display

**TaskForm – 12 tests**

- Validation
- Submit & cancel flows

**TaskSummary – 13 tests**

- Summary cards
- Task counts
- Reactive updates

---

## ⚙️ Testing Approach

- Isolated unit testing
- Business logic + UI validation
- Mocked and deterministic data
- Real user interaction scenarios

---

## 🚀 Run Tests

```bash
npm run test
```

or

```bash
npx vitest
```

---

## 💡 Key Highlights

- 84 unit tests covering all critical flows
- Clear separation of concerns (service vs UI)
- Focus on real-world user behavior
- Modern testing stack (fast and scalable)

---

## 🏁 Conclusion

This testing suite ensures a **reliable, scalable, and production-ready application**, while demonstrating strong understanding of:

- Test design
- Component isolation
- Frontend architecture

---

# 🇪🇸 Versión en Español

## 📌 Resumen

El proyecto incluye una **suite completa de tests unitarios** que valida tanto la **lógica de negocio** como el **comportamiento de la interfaz**, garantizando calidad y estabilidad.

---

## 📊 Cobertura

Se han implementado **84 tests unitarios**:

- TaskService: 17 tests
- App: 4 tests
- AppRoutes: 6 tests
- AppComponent: 4 tests
- AppHeader: 5 tests
- TaskList: 11 tests
- TaskDetail: 12 tests
- TaskForm: 12 tests
- TaskSummary: 13 tests

---

## 🎯 Enfoque

- Tests aislados por componente/servicio
- Validación de lógica + interfaz
- Uso de datos mock
- Simulación de interacciones reales

---

## 🔥 Highlight

> This project doesn’t just include tests — it reflects a structured testing strategy focused on reliability, scalability, and real user behavior.
